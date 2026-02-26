<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class ForgotPasswordController extends Controller
{
    public function sendResetLinkEmail(Request $request)
    {
        // Validation
        $request->validate(['email' => 'required|email']);

        // Vérifie si l'utilisateur existe
        $user = DB::table('utilisateurs')->where('email', $request->email)->first();
        if (!$user) {
            return response()->json(['message' => 'Utilisateur introuvable.'], 404);
        }

        // Génère un token unique
        $token = Str::random(60);

        // Stocke le token dans la table password_resets_tokens
        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $request->email],
            ['token' => $token, 'created_at' => now()]
        );

        // Crée le lien de réinitialisation
        $resetLink = url("/reset-password?token=$token&email={$request->email}");

        // Envoie l'e-mail
        Mail::raw("Cliquez ici pour réinitialiser votre mot de passe : $resetLink", function ($message) use ($request) {
            $message->from('randrianivolalainaalpha@gmail.com', 'Mon Application');
            $message->to($request->email)
                    ->subject('Réinitialisation du mot de passe');
        });

        return response()->json(['message' => 'Lien de réinitialisation envoyé.']);
    }
}

