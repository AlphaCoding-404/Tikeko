<?php

namespace App\Http\Controllers;
use App\Models\Evenement;

use Illuminate\Http\Request;

class AdminEvenementController extends Controller
{
  // 📌 Lister tous les évènements d’un administrateur avec le staff
    public function index(Request $request)
    {
        $adminId = $request->query('admin_id');

        if (!$adminId) {
            return response()->json([
                'success' => false,
                'message' => 'Admin ID manquant'
            ], 400);
        }

        $evenements = Evenement::with(['staff', 'administrateur', 'tarif'])
            ->where('administrateur_id', $adminId)
            ->get();

        return response()->json($evenements);
    }

    // 📌 Créer un évènement avec possibilité d’assigner du staff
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
            'administrateur_id' => 'required|exists:utilisateurs,id',
            'tarif_id' => 'required|exists:tarifs,id',
            'staff' => 'array',
            'staff.*' => 'exists:utilisateurs,id',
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

        // Assigner les staff si fournis
        if (!empty($validated['staff'])) {
            $event->staff()->attach($validated['staff']);
        }

        return response()->json($event->load('staff', 'administrateur', 'tarif'), 201);
    }

    // 📌 Voir un évènement avec staff et administrateur
    public function show($id)
    {
        $event = Evenement::with(['staff', 'administrateur', 'tarif'])->findOrFail($id);
        return response()->json($event);
    }

    // 📌 Mettre à jour un évènement (sauf l’état)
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
        'photoEvenement' => 'nullable|file|mimes:jpg,jpeg,png,gif|max:5120',
        'videoEvenement' => 'nullable|file|mimes:mp4,avi,mov,wmv|max:20000',
        'evaluation' => 'nullable|numeric|min:0|max:5',
        'nombre_de_place' => 'sometimes|integer|min:1',
        'tarif_id' => 'nullable|exists:tarifs,id',
        'staff' => 'array',
        'staff.*' => 'exists:utilisateurs,id',
    ]);

    if ($request->hasFile('photoEvenement')) {
        $validated['photoEvenement'] = $request->file('photoEvenement')->store('images', 'public');
    }

    if ($request->hasFile('videoEvenement')) {
        $validated['videoEvenement'] = $request->file('videoEvenement')->store('videos', 'public');
    }

    // Séparer staff pour le sync
    $staff = $validated['staff'] ?? [];
    unset($validated['staff']);

    $event->update($validated);

    if ($staff) {
        $event->staff()->sync($staff);
    }

    return response()->json($event->load('staff', 'administrateur', 'tarif'));
}

    // 📌 Supprimer un évènement
    public function destroy($id)
    {
        $event = Evenement::findOrFail($id);
        $event->delete();

        return response()->json(['message' => 'Événement supprimé avec succès']);
    }
}
