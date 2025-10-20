<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Utilisateur;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str; 

class UtilisateurController extends Controller
{
     // Retourne tous les organisateurs
    public function index()
    {
        return response()->json(Utilisateur::all());
    }
    public function tousLesOrganisateurs()
    {
        $organisateurs = Utilisateur::where('statut', 'organisateur')
            ->get(['id', 'nom', 'prenom']); // tu n’as besoin que de l’id et nom/prenom

        return response()->json($organisateurs);
    }
    
     // Récupérer les organisateurs liés aux événements d'un administrateur
    public function lesOrganisateurs(Request $request)
    {
        $adminId = $request->query('administrateur_id');

        if (!$adminId) {
            return response()->json([
                'error' => 'administrateur_id est requis'
            ], 400);
        }

        // On récupère tous les organisateurs liés aux événements de cet admin
        $organisateurs = Utilisateur::where('statut', 'organisateur')
            ->whereHas('evenements', function ($q) use ($adminId) {
                $q->where('administrateur_id', $adminId);
            })
            ->with(['evenements' => function ($q) use ($adminId) {
                $q->where('administrateur_id', $adminId)
                ->select('evenements.id', 'evenements.titre', 'evenements.administrateur_id');
            }])
            ->get(['id', 'nom', 'prenom', 'telephone', 'statut']);

        return response()->json($organisateurs);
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
            'email' => 'nullable|string|email|max:255|unique:utilisateurs,email',
            'telephone' => 'required|string|min:10|unique:utilisateurs,telephone',
            'mdp' => 'required|string|min:6|confirmed', // attend mdp + mdp_confirmation
        ]);

        $user = Utilisateur::create([
            'nom' => $validated['nom'],
            'prenom' => $validated['prenom'],
            'email'=> $validated['email'],
            'telephone' => $validated['telephone'],
            'mdp' => Hash::make($validated['mdp']),
            'statut' => 'organisateur', // forcé
        ]);

        // Générer un token aléatoire
        $token = Str::random(60);
        $user->remember_token = $token;
        $user->save();

        return response()->json([
            'message' => 'Organisateur créé avec succès',
            'user' => $user,
            'token' => $token
        ], 201);
   }

    public function show($id)
    {
        return Utilisateur::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $user = Utilisateur::findOrFail($id);

        // règles dynamiques : only validate mdp if fourni
        $rules = [
            'nom' => 'sometimes|required|string|max:255',
            'prenom' => 'sometimes|required|string|max:255',
            // telephone unique sauf pour l'utilisateur courant
            'telephone' => "sometimes|required|string|min:10|unique:utilisateurs,telephone,{$id}",
        ];

        // Si le frontend envoie un mot de passe non vide, on valide la confirmation
        if ($request->filled('mdp')) {
            $rules['mdp'] = 'required|string|min:6|confirmed'; // attend mdp + mdp_confirmation
        }

        $validated = $request->validate($rules);

        // Si mdp présent et validé → hacher avant update
        if (isset($validated['mdp'])) {
            $validated['mdp'] = Hash::make($validated['mdp']);
        }

        // Mise à jour (seuls les champs validés seront passés)
        $user->update($validated);

        return response()->json($user, 200);
    }

    public function destroy($id)
    {
        $user = Utilisateur::findOrFail($id);
        $user->delete();
        return response()->json(null, 204);
    }

    public function nombreTotal()
    {
        // Compte tous les utilisateurs
        $totalUsers = Utilisateur::count();

        // Retourne la réponse JSON
        return response()->json([
            'count' => $totalUsers
        ]);
    }

}
