
<?php

ini_set('display_errors',1);
error_reporting(1);


header("Access-Control-Allow-Origin: http://localhost:4200");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Expose-Headers: X-Contador-Sesion, X-Contador-Cookie");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
 
//cookies configurar y crear al ingreso a la api
session_set_cookie_params([
    "lifetime" =>0, //dura hasta cerrar el navegador
    "path"=>'/',
    "httponly"=>true,
    "samesite" => "Lax"
]);
//variables de sesion

$_SESSION["contador"] = ($_SESSION["contador"] ?? 0)+1;
$_SESSION["ultimo_metodo"] = $_SERVER["REQUEST_METHOD"];

$contadorCookie = intval($_COOKIE["contador"] ?? 0 )+1;
setcookie("contador",(string)$contadorCookie,[
    'expires'  => time() + 60 * 60 * 24 * 30,   // 30 días
    'path'     => '/',
    'httponly' => false,       // debe estar false para que pueda leer angular
    'samesite' => 'Lax',      // no se envía en peticiones de otros sitios (protege de CSRF) 
]);

header("X-Contador-Sesion: " . $_SESSION["contador"]);
header("X-Contador-Cookie: " . $contadorCookie);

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

        $_SESSION["ultimo_cliente"] = $datos["nombre"] . " " . $datos["apellido"];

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
