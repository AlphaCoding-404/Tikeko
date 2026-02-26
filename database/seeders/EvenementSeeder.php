<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Evenement;
use App\Models\Utilisateur;
use App\Models\Tarif;
class EvenementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
     Evenement::factory(5)
    ->for(Utilisateur::factory(), 'administrateur')
    ->for(Tarif::factory(), 'tarif')
    ->create();
    }
}
