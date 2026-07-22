<?php
/**
 * Recebe os dados do formulário de Boas Vindas (JSON via fetch) e grava no MySQL.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

// Ajuste/restrinja o domínio de origem em produção, se o front estiver em outro domínio.
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método não permitido.']);
    exit;
}

require __DIR__ . '/config.php';

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Dados inválidos.']);
    exit;
}

function clean_str($value): string {
    return trim(strip_tags((string) ($value ?? '')));
}

$nome          = clean_str($data['nome'] ?? '');
$estado_civil  = clean_str($data['estado_civil'] ?? '');
$telefone      = clean_str($data['telefone'] ?? '');
$idadeRaw      = clean_str($data['idade'] ?? '');
$comoConheceu  = clean_str($data['como_conheceu'] ?? '');

$errors = [];

if ($nome === '') {
    $errors['nome'] = 'Informe o nome completo.';
}

if ($estado_civil === '') {
    $errors['estado_civil'] = 'Informe o estado civil.';
}

$idade = null;
if ($idadeRaw !== '') {
    if (!ctype_digit($idadeRaw) || (int) $idadeRaw < 0 || (int) $idadeRaw > 120) {
        $errors['idade'] = 'Idade inválida.';
    } else {
        $idade = (int) $idadeRaw;
    }
}

$allowedOrigens = [
    'Indicação de amigo',
    'Internet/Redes Sociais',
    'Evento da igreja',
    'Passando em frente',
    'Outro',
];
if ($comoConheceu !== '' && !in_array($comoConheceu, $allowedOrigens, true)) {
    $comoConheceu = 'Outro';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Revise os campos destacados.', 'errors' => $errors]);
    exit;
}

try {
    $conn = get_db_connection();

    $stmt = $conn->prepare(
        'INSERT INTO visitantes (nome, telefone, idade, estado_civil, como_conheceu, criado_em)
         VALUES (?, ?, ?, ?, ?, NOW())'
    );

    $stmt->bind_param(
        'ssiss',
        $nome,
        $telefone,
        $idade,
        $estado_civil,
        $comoConheceu
    );

    $stmt->execute();
    $stmt->close();
    $conn->close();

    echo json_encode(['success' => true, 'message' => 'Cadastro recebido com sucesso.']);
} catch (mysqli_sql_exception $e) {
    // Duplicidade de e-mail (se a coluna tiver UNIQUE) ou outro erro de banco.
    if ($e->getCode() === 1062) {
        http_response_code(409);
        echo json_encode(['success' => false, 'message' => 'Este e-mail já está cadastrado.']);
        exit;
    }

    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Erro ao salvar no banco de dados.']);
    // Log interno (não exposto ao usuário):
    error_log('[boas-vindas] Erro DB: ' . $e->getMessage());
}