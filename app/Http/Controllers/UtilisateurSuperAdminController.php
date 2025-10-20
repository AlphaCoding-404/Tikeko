<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Utilisateur;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UtilisateurSuperAdminController extends Controller
{
     // Récupérer tous les utilisateurs
    public function index()
    {
        return response()->json(Utilisateur::all(), 200);
    }

    // Récupérer un utilisateur par ID
    public function show($id)
    {
        $user = Utilisateur::find($id);
        if (!$user) {
            return response()->json(['message' => 'Utilisateur introuvable'], 404);
        }
        return response()->json($user, 200);
    }

    // Créer un nouvel utilisateur et générer un token
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'email' => 'nullable|string|email|max:255|unique:utilisateurs,email',
            'telephone' => 'required|string|min:10|unique:utilisateurs,telephone',
            'statut' => 'nullable|string|max:50',
            'mdp' => 'required|string|min:6|confirmed', // mdp + mdp_confirmation
        ]);

        $validated['mdp'] = Hash::make($validated['mdp']);

        $user = Utilisateur::create($validated);

        // Générer et sauvegarder le token (ex: remember_token)
        $token = Str::random(60);
        $user->remember_token = $token;
        $user->save();

        return response()->json([
            'message' => 'Utilisateur créé avec succès',
            'user' => $user,
            'token' => $token
        ], 201);
    }

    // Mettre à jour un utilisateur ; si mdp changé -> regénère token
    public function update(Request $request, $id)
    {
        $user = Utilisateur::find($id);
        if (!$user) {
            return response()->json(['message' => 'Utilisateur introuvable'], 404);
        }

        $rules = [
            'nom' => 'sometimes|required|string|max:255',
            'prenom' => 'sometimes|required|string|max:255',
            'telephone' => "sometimes|required|string|min:10|unique:utilisateurs,telephone,{$id}",
            'statut' => 'nullable|string|max:50',
        ];

        // Si le frontend envoie un mot de passe, on demande confirmation
        if ($request->filled('mdp')) {
            $rules['mdp'] = 'required|string|min:6|confirmed';
        }

        $validated = $request->validate($rules);

        // Si mdp présent -> hacher et regénérer token
        $newToken = null;
        if (isset($validated['mdp'])) {
            $validated['mdp'] = Hash::make($validated['mdp']);
            $newToken = Str::random(60);
            $user->remember_token = $newToken; // affecte le token
            // on ne save pas encore pour éviter double save, on va update après
        }

        $user->update($validated);

        // Si token regénéré, on a déjà affecté remember_token -> sauvegarder
        if ($newToken) {
            $user->save();
        }

        $response = [
            'message' => 'Utilisateur mis à jour avec succès',
            'user' => $user
        ];

        if ($newToken) {
            $response['token'] = $newToken;
        }

        return response()->json($response, 200);
    }

    // Supprimer un utilisateur
    public function destroy($id)
    {
        $user = Utilisateur::find($id);
        if (!$user) {
            return response()->json(['message' => 'Utilisateur introuvable'], 404);
        }
        $user->delete();
        return response()->json(['message' => 'Utilisateur supprimé avec succès'], 200);
    }

}
