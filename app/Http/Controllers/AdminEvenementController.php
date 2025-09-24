<?php

namespace App\Http\Controllers;
use App\Models\Evenement;

use Illuminate\Http\Request;

class AdminEvenementController extends Controller
{
   // AdminEvenementController.php
public function index(Request $request)
{
    // Récupérer l'ID de l'admin depuis le frontend
    $adminId = $request->query('admin_id');

    if (!$adminId) {
        return response()->json([
            'success' => false,
            'message' => 'Admin ID manquant'
        ], 400);
    }

    $evenements = Evenement::with(['organisateur', 'administrateur', 'tarif'])
        ->where('administrateur_id', $adminId)
        ->get();

    return response()->json($evenements);
}

    // Créer un événement
    public function store(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'dateEvenement' => 'required|date',
            'heure' => 'required',
            'lieu' => 'required|string|max:255',
            'categorie' => 'required|string|max:100',
            'description' => 'required|string',
            'longDescription' => 'nullable|string',
            'photoEvenement' => 'nullable|string',
            'videoEvenement' => 'nullable|string',
            'evaluation' => 'nullable|numeric|min:0|max:5',
            'etat' => 'in:active,draft,cancelled',
            'nombre_de_place' => 'required|integer|min:1',
            'organisateur_id' => 'required|exists:utilisateurs,id',
            'administration_id' => 'required|exists:administrations,id',
            'tarif_id' => 'required|exists:tarifs,id',
        ]);

        $event = Evenement::create($validated);

        return response()->json($event, 201);
    }

    // Voir un événement
    public function show($id)
    {
        $event = Evenement::with(['organisateur', 'administration', 'tarif'])->findOrFail($id);
        return response()->json($event);
    }

    // Modifier un événement (sauf etat)
    public function update(Request $request, $id)
    {
        $event = Evenement::findOrFail($id);

        $validated = $request->validate([
            'titre' => 'sometimes|string|max:255',
            'dateEvenement' => 'sometimes|date',
            'heure' => 'sometimes',
            'lieu' => 'sometimes|string|max:255',
            'categorie' => 'sometimes|string|max:100',
            'description' => 'sometimes|string',
            'longDescription' => 'nullable|string',
            'photoEvenement' => 'nullable|string',
            'videoEvenement' => 'nullable|string',
            'evaluation' => 'nullable|numeric|min:0|max:5',
            'nombre_de_place' => 'sometimes|integer|min:1',
            'organisateur_id' => 'sometimes|exists:utilisateurs,id',
            'administration_id' => 'sometimes|exists:administrations,id',
            'tarif_id' => 'sometimes|exists:tarifs,id',
        ]);

        // Empêcher la modif de l'état
        unset($validated['etat']);

        $event->update($validated);

        return response()->json($event);
    }

    // Supprimer un événement
    public function destroy($id)
    {
        $event = Evenement::findOrFail($id);
        $event->delete();
        return response()->json(['message' => 'Événement supprimé avec succès']);
    }
}
