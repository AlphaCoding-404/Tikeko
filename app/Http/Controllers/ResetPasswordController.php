<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class ResetPasswordController extends Controller
{
    public function reset(Request $request)
    {
        // Validation
        $request->validate([
            'email' => 'required|email',
            'token' => 'required',
            'password' => 'required|string|min:8|confirmed',
        ]);

        // Vérifie le token dans password_reset_tokens
        $record = DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->where('token', $request->token)
            ->first();

        if (!$record) {
            return response()->json(['message' => 'Token invalide ou expiré.'], 400);
        }

        // Vérifie l'expiration du token (2 minutes = 120 secondes)
        $expiresAt = strtotime($record->created_at) + 120; 
        if (time() > $expiresAt) {
            // Supprime le token expiré
            DB::table('password_resets')->where('email', $request->email)->delete();
            return response()->json(['message' => 'Token expiré.'], 400);
        }

        // Met à jour le mot de passe de l'utilisateur
        DB::table('utilisateurs')
            ->where('email', $request->email)
            ->update(['mdp' => Hash::make($request->password)]);

        // Supprime le token après utilisation
        DB::table('password_reset_tokens')->where('email', $request->email)->delete();

        return response()->json(['message' => 'Mot de passe réinitialisé avec succès.']);
    }
}
