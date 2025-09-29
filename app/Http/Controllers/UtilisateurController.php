<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Utilisateur;

class UtilisateurController extends Controller
{
     // Retourne tous les organisateurs
    public function index()
    {
        return response()->json(Utilisateur::all());
    }
     public function LesOrganisateurs()
    {
        return response()->json(Utilisateur::where('statut', 'organisateur')->get());
    }
     public function LesAdministrateurs()
    {
        return response()->json(Utilisateur::where('statut', 'administrateur')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'telephone' => 'required|string|max:20',
            'statut' => 'nullable|string',
        ]);

        $user = Utilisateur::create($validated);
        return response()->json($user, 201);
    }

    public function show($id)
    {
        return Utilisateur::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $user = Utilisateur::findOrFail($id);
        $user->update($request->all());
        return response()->json($user);
    }

    public function destroy($id)
    {
        $user = Utilisateur::findOrFail($id);
        $user->delete();
        return response()->json(null, 204);
    }
}
