<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Tarif;

class TarifController extends Controller
{
    public function index()
    {
        return response()->json(Tarif::all());
    }
    // Création d’un nouveau tarif
    public function store(Request $request)
    {
        $validated = $request->validate([
            'montant' => 'required|numeric',
            'type' => 'required|string|max:255',
        ]);

        $tarif = Tarif::create($validated);
        return response()->json($tarif, 201);
    }

    // Afficher un tarif précis
    public function show($id)
    {
        $tarif = Tarif::findOrFail($id);
        return response()->json($tarif, 200);
    }

    // Mise à jour
    public function update(Request $request, $id)
    {
        $tarif = Tarif::findOrFail($id);

        $validated = $request->validate([
            'montant' => 'required|numeric',
            'type' => 'required|string|max:255',
        ]);

        $tarif->update($validated);
        return response()->json($tarif, 200);
    }

    // Suppression
    public function destroy($id)
    {
        $tarif = Tarif::findOrFail($id);
        $tarif->delete();

        return response()->json(['message' => 'Tarif supprimé'], 200);
    }
}
