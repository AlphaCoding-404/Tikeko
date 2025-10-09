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
            'billet' => function($q) {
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
    // PaymentController.php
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
            'methode' => 'required|string',// Mvola, Visa, etc.

        ]);

        $user = $request->user();
         // Vérifier si l'utilisateur a déjà payé pour cet événement
        $existingPayment = Billet::where('client_id', $user->id)
            ->where('evenement_id', $request->evenement_id)
            ->first();

        if ($existingPayment) {
            return response()->json([
                'message' => 'Vous avez déjà réservé un billet pour cet événement.'
            ], 400);
        }

        // Générer un identifiant unique pour le QR code
        $qrCode ='TKT' . strtoupper(substr(md5($user->id . time() . rand()), 0, 6));

        // Création du billet
        $billet = Billet::create([
            'qr_code' => $qrCode,
            'etat' => 'non utilisé',
            'nombre_de_personne' => 1,
            'evenement_id' => $request->evenement_id,
            'client_id' => $user->id,
        ]);

        // Création du paiement
        $payment = Payment::create([
            'billet_id' => $billet->id,
            'evenement_id' => $request->evenement_id,
            'client_id' => $user->id,
            'montant' => $billet->evenement->tarif->montant,
            'type' => $request->methode,
            'date_de_payment' => now(), // <- date actuelle // ici le type de paiement
            'statut' => 'success',
        ]);

        return response()->json(
            [
                'message' => 'Paiement réussi',
                'ticket' => $billet->load('evenement.tarif'),
            ],
            201,
        );
    }
}
