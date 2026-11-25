
<?php
class Conexion {
    private $servidor = "localhost";
    private $usuario = "root";
    private $password = "root";
    private $baseDatos = "sexto";
    public function conectar() {
        $conexion = new mysqli(
            $this->servidor,
            $this->usuario,
            $this->password,
            $this->baseDatos
        );
        if ($conexion->connect_error) {
            die("Error de conexión");
        }
        $conexion->set_charset("utf8mb4");
        return $conexion;
    }
}
