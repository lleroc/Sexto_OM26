
<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once "cliente.php";
$cliente = new Cliente();
$metodo = $_SERVER["REQUEST_METHOD"];
$datos = json_decode(
    file_get_contents("php://input"), true
);
$cliente->id = intval($_GET["id"] ?? 0);
switch ($metodo) {
    case "GET":
        if ($cliente->id > 0) {
            echo json_encode($cliente->buscar());
        } else {
            echo json_encode($cliente->listar());
        }
        break;
    case "POST":
        $cliente->nombre = $datos["nombre"];
        $cliente->apellido = $datos["apellido"];
        $cliente->correo = $datos["correo"];
        $cliente->telefono = $datos["telefono"];
        $cliente->estado = $datos["estado"];
        echo json_encode([
            "estado" => $cliente->insertar()
        ]);
        break;
    case "PUT":
        $cliente->nombre = $datos["nombre"];
        $cliente->apellido = $datos["apellido"];
        $cliente->correo = $datos["correo"];
        $cliente->telefono = $datos["telefono"];

         $cliente->estado = $datos["estado"];

        echo json_encode([
            "estado" => $cliente->actualizar()
        ]);
        break;
    case "DELETE":
        echo json_encode([
            "estado" => $cliente->eliminar()
        ]);
        break;
    default:
        http_response_code(405);
        echo json_encode([
            "mensaje" => "Método no permitido"
        ]);
}
