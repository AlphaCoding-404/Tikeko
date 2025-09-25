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
}
