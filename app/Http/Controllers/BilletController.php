<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Billet;
use App\Models\Payment;
use Illuminate\Support\Facades\Auth;


class BilletController extends Controller
{
    //AFFICHAGE DES BILLETS D'UN CLIENT AVEC LES EVENEMENTS ET TARIFS
    public function index(Request $request)
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Utilisateur non authentifié'], 401);
        }

        // Récupère les billets de l'utilisateur avec les événements et tarifs
        $tickets = Billet::with(['evenement.tarif'])
            ->where('client_id', $user->id)
            ->get();

        // Retourne un tableau vide si aucun billet
        return response()->json($tickets ?? []);
    }
    //AFFICHAGE D'UN BILLET D'UN CLIENT AVEC LES EVENEMENTS ET TARIFS COTE ORGANISATEURS
    public function show(Request $request, $id)
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Utilisateur non authentifié'], 401);
        }

        $ticket = Billet::with(['evenement.tarif'])
            ->where('id', $id)
            ->where('client_id', $user->id)
            ->first();

        if (!$ticket) {
            return response()->json(['message' => 'Ticket introuvable'], 404);
        }

        return response()->json($ticket);
    }

    // Récupérer les billets d’un événement
    public function getBilletsByEvent($eventId)
    {
        $billets = Billet::with(['client', 'evenement.tarif'])
            ->where('evenement_id', $eventId)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $billets
        ]);
    }

    // Récupérer un billet par qr_code
    public function getByQrCode($qr_code)
    {
        $billet = Billet::with(['client', 'evenement', 'evenement.tarif'])
            ->where('qr_code', $qr_code)
            ->first();

        if (!$billet) {
            return response()->json([
                'success' => false,
                'message' => 'Billet non trouvé'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $billet
        ]);
    }

    // Valider un billet
    public function validateTicket(Request $request, $qr_code)
    {
        $billet = Billet::where('qr_code', $qr_code)->first();

        if (!$billet) {
            return response()->json([
                'success' => false,
                'message' => 'Billet non trouvé'
            ], 404);
        }

        if ($billet->etat === 'utilisé') {
            return response()->json([
                'success' => false,
                'message' => 'Billet déjà validé'
            ], 400);
        }

        // 🔹 Marquer le billet comme utilisé
        $billet->etat = 'utilisé';
        $billet->save();

        // 🔹 Vérifier s'il y a un paiement associé
        if ($billet->payment_id) {
            $payment = Payment::find($billet->payment_id);

            if ($payment) {
                // Option 1 : marquer le paiement comme payé uniquement si tous les billets sont utilisés
                $allUsed = $payment->billets->every(fn($b) => $b->etat === 'utilisé');
                if ($allUsed) {
                    $payment->statut = 'payé';
                    $payment->save();
                }

                // Option 2 : si tu veux marquer le paiement payé dès qu’un billet est validé, remplace le bloc ci-dessus par :
                // $payment->statut = 'payé';
                // $payment->save();
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Billet validé avec succès',
            'data' => $billet
        ]);
    }
    public function billetsUtilisesParAdmin($adminId)
    {
        $billets = Billet::where('etat', 'utilisé')
            ->whereHas('evenement', function ($query) use ($adminId) {
                $query->where('administrateur_id', $adminId);
            })
            ->with(['evenement', 'evenement.tarif', 'client']) // si tu veux les infos liées
            ->get();

        return response()->json($billets);
    }

    // 📄 AFFICHAGE DES BILLETS DES ÉVÉNEMENTS CRÉÉS PAR L’ADMIN
    public function billetsParEvenement(Request $request)
    {
        $eventId = $request->query('evenement_id');

        if (!$eventId) {
            return response()->json(['message' => 'ID de l’événement requis'], 400);
        }

        // Charger les billets de cet événement avec client + tarif
        $billets = Billet::with(['client', 'evenement.tarif'])
            ->where('evenement_id', $eventId)
            ->get();

        return response()->json($billets);
    }

    public function destroy($id)
    {
        $billet = Billet::find($id);

        if (!$billet) {
            return response()->json(['message' => 'Billet introuvable'], 404);
        }

        $billet->delete();

        return response()->json(['message' => 'Billet supprimé avec succès']);
    }
}
