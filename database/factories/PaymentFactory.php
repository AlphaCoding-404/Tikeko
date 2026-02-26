<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Payment>
 */
class PaymentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'type' => $this->faker->randomElement(['carte_visa', 'airtel', 'telma', 'orange','sur place']),
            'date_de_payment' => $this->faker->dateTimeBetween('-1 month', 'now'),
            'statut' => $this->faker->randomElement(['payé', 'non payé']),
        ];
    }
}
