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

    public function index(Request $request)
    {
        $adminId = $request->query('administrateur_id'); // ID de l'utilisateur connecté

        // On récupère tous les paiements, filtrés par admin si fourni
        $payments = Payment::with([
            'billet' => function ($q) {
                $q->with(['evenement', 'client']);
            }
        ])
            ->when($adminId, function ($q) use ($adminId) {
                $q->whereHas('billet.evenement', function ($q2) use ($adminId) {
                    $q2->where('administrateur_id', $adminId);
                });
            })
            ->get();

        // Formatage pour le frontend
        $paymentsData = $payments->map(function ($payment) {
            return [
                'id' => $payment->id,
                'type' => $payment->type,
                'montant' => $payment->billet->evenement->tarif->montant ?? $payment->montant,
                'date_de_payment' => $payment->date_de_payment,
                'reference' => $payment->billet->id,
                'billet_qr' => $payment->billet->qr_code,
                'evenement' => $payment->billet->evenement->titre ?? "Événement supprimé",
                'evenement_id' => $payment->billet->evenement->id ?? null,
                'client' => $payment->billet->client->prenom ?? "Client supprimé",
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
                'nombre_de_personne' => 1,
                'evenement_id' => $evenement->id,
                'client_id' => $user->id,
            ]);

            $billets[] = $billet->load('evenement.tarif'); // ✅ ici on charge les relations billet par billet
        }

        // 💳 Création du paiement global
        $payment = \App\Models\Payment::create([
            'billet_id' => $billets[0]->id,
            'evenement_id' => $evenement->id,
            'client_id' => $user->id,
            'montant' => $montantTotal,
            'type' => $request->methode,
            'date_de_payment' => now(),
            'statut' => 'success',
        ]);

        return response()->json([
            'message' => 'Paiement réussi',
            'tickets' => $billets,
            'quantite' => $quantite,
            'montant_total' => $montantTotal,
        ], 201);
    }
}
