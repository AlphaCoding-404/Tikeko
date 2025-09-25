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
            'photoEvenement' => 'nullable|file|mimes:jpg,jpeg,png,gif',
            'videoEvenement' => 'nullable|file|mimes:mp4,avi,mov,wmv|max:20000',
            'evaluation' => 'nullable|numeric|min:0|max:5',
            'etat' => 'in:en approbation',
            'nombre_de_place' => 'required|integer|min:1',
            'organisateur_id' => 'required|exists:utilisateurs,id',
            'administrateur_id' => 'required|exists:utilisateurs,id',
            'tarif_id' => 'required|exists:tarifs,id',
        ]);

        // Upload image
        if ($request->hasFile('photoEvenement')) {
            $validated['photoEvenement'] = $request->file('photoEvenement')->store('images', 'public');
        }

        // Upload vidéo
        if ($request->hasFile('videoEvenement')) {
            $validated['videoEvenement'] = $request->file('videoEvenement')->store('videos', 'public');
        }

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
            'titre' => 'required|string|max:255',
            'dateEvenement' => 'required|date',
            'heure' => 'required',
            'lieu' => 'required|string|max:255',
            'categorie' => 'required|string|max:100',
            'description' => 'required|string',
            'longDescription' => 'nullable|string',
            'photoEvenement' => 'nullable|file|mimes:jpg,jpeg,png,gif',
            'videoEvenement' => 'nullable|file|mimes:mp4,avi,mov,wmv|max:20000',
            'evaluation' => 'nullable|numeric|min:0|max:5',
            'nombre_de_place' => 'required|integer|min:1',
            'organisateur_id' => 'required|exists:utilisateurs,id',
            'administrateur_id' => 'required|exists:utilisateurs,id',
            'tarif_id' => 'required|exists:tarifs,id',
        ]);

        // Upload image
        if ($request->hasFile('photoEvenement')) {
            $validated['photoEvenement'] = $request->file('photoEvenement')->store('images', 'public');
        }

        // Upload vidéo
        if ($request->hasFile('videoEvenement')) {
            $validated['videoEvenement'] = $request->file('videoEvenement')->store('videos', 'public');
        }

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
