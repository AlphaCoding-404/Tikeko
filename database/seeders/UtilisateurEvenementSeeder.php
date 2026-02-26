<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Models\Evenement;
use App\Models\Utilisateur;

class UtilisateurEvenementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
    {
        // Récupérer tous les événements et les organisateurs uniquement
        $evenements = Evenement::all();
        $organisateurs = Utilisateur::where('statut', 'organisateur')->get();

        foreach ($evenements as $evenement) {
            // Choisir aléatoirement 1 à 3 organisateurs pour cet événement
            $organisateursForEvent = $organisateurs->random(rand(1, min(3, $organisateurs->count())));

            foreach ($organisateursForEvent as $user) {
                DB::table('evenement_utilisateur')->insert([
                    'evenement_id' => $evenement->id,
                    'utilisateur_id' => $user->id,
                    'role' => 'staff', // on fixe le rôle
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }
}
