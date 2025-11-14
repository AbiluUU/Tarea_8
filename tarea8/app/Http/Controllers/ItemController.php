<?php

namespace App\Http\Controllers;

use App\Models\Item;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ItemController extends Controller
{
    /**
     * Muestra el formulario para crear un nuevo ítem.
     */
    public function create()
    {
        // Obtener categorías distintas ya existentes como opciones
        $categories = Item::query()
            ->select('category')
            ->whereNotNull('category')
            ->distinct()
            ->orderBy('category')
            ->pluck('category')
            ->filter()
            ->values()
            ->toArray();

        // Fallback si no hay categorías aún
        if (empty($categories)) {
            $categories = [
                'Libros', 'Películas', 'Electrónica', 'Videojuegos', 'Música', 'Ropa', 'Deportes',
            ];
        }

        return Inertia::render('Items/Create', [
            'categories' => $categories,
        ]);
    }

    /**
     * Almacena un nuevo ítem.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);

        $item = new Item();
        $item->title = $validated['title'];
        $item->category = $validated['category'];
        $item->description = $validated['description'] ?? null;
        $item->save();

        // Redirigir a listado de items con mensaje
        return redirect()->route('items.index')->with('success', 'Ítem creado exitosamente');
    }

    /**
     * Muestra estadísticas de cantidad por categoría.
     */
    public function stats()
    {
        $stats = Item::query()
            ->selectRaw('COALESCE(category, "Sin categoría") as category, COUNT(*) as count')
            ->groupBy('category')
            ->orderByDesc('count')
            ->get()
            ->map(function ($row) {
                return [
                    'category' => $row->category,
                    'count' => (int) $row->count,
                ];
            });

        return Inertia::render('Items/Stats', [
            'stats' => $stats,
        ]);
    }
}