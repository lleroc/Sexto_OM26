
<?php

require_once "conexion.php";

class Cliente {

    private $conexion;

    public $id;
    public $nombre;
    public $apellido;
    public $correo;
    public $telefono;

    // Constructor
    public function __construct() {
        $db = new Conexion();
        $this->conexion = $db->conectar();
    }

    // LISTAR CLIENTES
    public function listar() {

        $sql = "SELECT * FROM clientes";

        $resultado = $this->conexion->query($sql);

        return $resultado->fetch_all(MYSQLI_ASSOC);
    }

    // BUSCAR CLIENTE
    public function buscar() {

        $sql = "SELECT * FROM clientes WHERE id = ?";

        $stmt = $this->conexion->prepare($sql);

        $stmt->bind_param("i", $this->id);

        $stmt->execute();

        return $stmt->get_result()->fetch_assoc();
    }

    // INSERTAR CLIENTE
    public function insertar() {

        $sql = "INSERT INTO clientes 
                (nombre, apellido, correo, telefono)
                VALUES (?, ?, ?, ?)";

        $stmt = $this->conexion->prepare($sql);

        $stmt->bind_param(
            "ssss",
            $this->nombre,
            $this->apellido,
            $this->correo,
            $this->telefono
        );

        return $stmt->execute();
    }

    // ACTUALIZAR CLIENTE
    public function actualizar() {

        $sql = "UPDATE clientes SET
                nombre = ?,
                apellido = ?,
                correo = ?,
                telefono = ?
                WHERE id = ?";

        $stmt = $this->conexion->prepare($sql);

        $stmt->bind_param(
            "ssssi",
            $this->nombre,
            $this->apellido,
            $this->correo,
            $this->telefono,
            $this->id
        );

        return $stmt->execute();
    }

    // ELIMINAR CLIENTE
    public function eliminar() {

        $sql = "DELETE FROM clientes WHERE id = ?";

        $stmt = $this->conexion->prepare($sql);

        $stmt->bind_param("i", $this->id);

        return $stmt->execute();
    }
}
