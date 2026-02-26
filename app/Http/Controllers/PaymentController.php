<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Billet;
use App\Models\Payment;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Auth;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
use Illuminate\Support\Facades\Http;

class PaymentController extends Controller
{
    // Liste des paiements pour l'administrateur connecté
   public function index(Request $request)
{
    $adminId = $request->query('administrateur_id');

    // Récupération des paiements avec billets, clients et tarif des événements
    $payments = Payment::with(['billets.evenement.tarif', 'billets.client'])
        ->when($adminId, fn($q) => $q->whereHas('billets.evenement', fn($query) => $query->where('administrateur_id', $adminId)))
        ->get();

    $paymentsData = $payments->map(function ($payment) {
        // Montant total du paiement
        $total = $payment->billets->sum(fn($billet) => $billet->evenement->tarif->montant ?? 0);

        // Somme des billets non utilisés du paiement
        $nonUtilise = $payment->billets
            ->filter(fn($billet) => ($billet->etat ?? '') === 'non utilisé')
            ->sum(fn($billet) => $billet->evenement->tarif->montant ?? 0);

        return [
            'id' => $payment->id,
            'type' => $payment->type,
            'client' => $payment->billets->first()?->client?->prenom ?? 'Client supprimé',
            'montant_total' => $total,
            'reste' => $nonUtilise, // ✅ reste correct par paiement
            'evenements' => $payment->billets
                ->map(fn($b) => [
                    'id' => $b->evenement->id,
                    'titre' => $b->evenement->titre,
                ])
                ->unique('id')
                ->values()
                ->toArray(),
            'date_de_payment' => $payment->date_de_payment,
            'statut' => $payment->statut,
        ];
    });

    return response()->json($paymentsData);
}
    public function store(Request $request)
    {
        $numero = $request->numero ?? $request->user()->telephone;

        if (!$numero) {
            return response()->json([
                'message' => 'Le numéro de téléphone est requis.'
            ], 422);
        }

        $request->validate([
            'evenement_id' => 'required|exists:evenements,id',
            'methode' => 'required|string',
            'quantite' => 'nullable|integer|min:1',
        ]);

        $user = $request->user();
        $quantite = $request->quantite ?? 1;

        // Récupération de l'événement et du tarif
        $evenement = \App\Models\Evenement::with('tarif')->findOrFail($request->evenement_id);
        $montantUnitaire = $evenement->tarif->montant;
        $montantTotal = $montantUnitaire * $quantite;

        $billets = [];

        // 🔁 Création des billets
        for ($i = 0; $i < $quantite; $i++) {
            $qrCode = 'TKT' . strtoupper(substr(md5($user->id . time() . rand()), 0, 8));

            $billet = \App\Models\Billet::create([
                'qr_code' => $qrCode,
                'etat' => 'non utilisé',
                'evenement_id' => $evenement->id,
                'client_id' => $user->id,
            ]);

            $billets[] = $billet->load('evenement.tarif'); // Charger relations
        }

        // 💳 Création du paiement global
        $payment = \App\Models\Payment::create([
            'evenement_id' => $evenement->id,
            'client_id' => $user->id,
            'montant' => $montantTotal,
            'type' => $request->methode,
            'date_de_payment' => now(),
            'statut' => 'non payé',
        ]);

        // 🔗 Associer chaque billet au paiement
        foreach ($billets as $billet) {
            $billet->payment_id = $payment->id;
            $billet->save();
        }

        return response()->json([
            'message' => 'Paiement réussi',
            'tickets' => $billets,
            'quantite' => $quantite,
            'montant_total' => $montantTotal,
            'payment_id' => $payment->id,
        ], 201);
    }
    public function destroy($id)
    {
        $payment = \App\Models\Payment::find($id);

        if (!$payment) {
            return response()->json([
                'message' => 'Paiement introuvable.'
            ], 404);
        }

        // Supprimer les billets liés (si tu veux éviter les orphelins)
        if ($payment->billets()->exists()) {
            $payment->billets()->delete();
        }

        $payment->delete();

        return response()->json([
            'message' => 'Paiement supprimé avec succès.'
        ], 200);
    }
}
