<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Http;

// Esta é a rota real que o React vai chamar
Route::post('/secure-scan', function (Request $request) {
    $filename = $request->input('filename');
    $fileSizeKb = $request->input('file_size_kb');

    try {
        // O Laravel liga-se ao teu microsserviço Python na porta 8001
        $response = Http::post('http://127.0.0.1:8001/scan', [
            'filename' => $filename,
            'file_size_kb' => $fileSizeKb,
        ]);

        $data = $response->json();
    } catch (\Exception $e) {
        // Se o Python estiver desligado, o Laravel avisa o Frontend com segurança
        $data = [
            'filename' => $filename,
            'safe' => false,
            'score' => 0,
            'message' => 'Erro interno: O microsserviço Python na porta 8001 está offline!'
        ];
    }

    // Devolvemos a resposta libertando o CORS para o React (localhost:5173) conseguir ler
    return response()->json($data)
        ->header('Access-Control-Allow-Origin', 'http://localhost:5173')
        ->header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization');
});
