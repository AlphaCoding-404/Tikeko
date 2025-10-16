<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Evenement;

class EvenementController extends Controller
{
    public function index()
    {
        // A modifier pour afficher que les évnéments avec le champs actif
        $evenements = Evenement::with('tarif','staff','administrateur')->where('etat', 'actif')->get();
        return response()->json($evenements);
    }
     public function show($id)
    {
        $evenement = Evenement::with(['administrateur', 'tarif','staff'])->find($id);

        if (!$evenement) {
            return response()->json(['message' => 'Événement introuvable'], 404);
        }

        return response()->json($evenement);
        }
    // Récupérer les événements liés à un organisateur
    public function mesEvenements($userId)
    {
        $evenements = Evenement::whereHas('staff', function ($query) use ($userId) {
            $query->where('utilisateur_id', $userId);
        })->with(['staff', 'administrateur', 'tarif'])->get();

        return response()->json([
            'success' => true,
            'data' => $evenements
        ], 200);
    }
  
}
