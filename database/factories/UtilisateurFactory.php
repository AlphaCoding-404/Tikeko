<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Utilisateur>
 */
class UtilisateurFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nom' => $this->faker->lastName(),
            'prenom' => $this->faker->firstName(),
            'telephone' => $this->faker->unique()->numerify(
                $this->faker->randomElement(['034', '032', '033', '038']) . '#######'
            ),
            'statut' => $this->faker->randomElement(['client', 'organisateur', 'administrateur']),
            'mdp' => Hash::make('password'), // mot de passe par défaut
            'remember_token'    => Str::random(60),
        ];
    }
}
