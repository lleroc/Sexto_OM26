
<?php

require_once "conexion.php";

class Cliente {

    private $conexion;

    public $id;
    public $nombre;
    public $apellido;
    public $correo;
    public $telefono;
    public $estado;

    // Constructor
    public function __construct() {
        $db = new Conexion();
        $this->conexion = $db->conectar();
    }

    // LISTAR CLIENTES
    public function listar() {

        $sql = "SELECT * FROM clientes WHERE estado = 1";

        $resultado = $this->conexion->query($sql);

        return $resultado->fetch_all(MYSQLI_ASSOC);
    }

    // BUSCAR CLIENTE
    public function buscar() {

        $sql = "SELECT * FROM clientes WHERE id = ? AND estado = 1";

        $stmt = $this->conexion->prepare($sql);

        $stmt->bind_param("i", $this->id);

        $stmt->execute();

        return $stmt->get_result()->fetch_assoc();
    }

    // INSERTAR CLIENTE
    public function insertar() {

        $sql = "INSERT INTO clientes 
                (nombre, apellido, correo, telefono, estado)
                VALUES (?, ?, ?, ?, 1)";

        $stmt = $this->conexion->prepare($sql);

        $stmt->bind_param(
            "ssssi",
            $this->nombre,
            $this->apellido,
            $this->correo,
            $this->telefono,
            $this->estado
        );

        return $stmt->execute();
    }

    // ACTUALIZAR CLIENTE
    public function actualizar() {

        $sql = "UPDATE clientes SET
                nombre = ?,
                apellido = ?,
                correo = ?,
                telefono = ?,
                estado = ?
                WHERE id = ?";

        $stmt = $this->conexion->prepare($sql);

        $stmt->bind_param(
            "ssssii",
            $this->nombre,
            $this->apellido,
            $this->correo,
            $this->telefono,
            $this->estado,
            $this->id
        );

        return $stmt->execute();
    }
     // Eliminacion Suave CLIENTE
    public function eliminar() {
        $sql = "UPDATE clientes SET
                estado = false
                WHERE id = ?";
        $stmt = $this->conexion->prepare($sql);
        $stmt->bind_param(
            "i",
            $this->id
        );
        return $stmt->execute();
    }

    // ELIMINAR CLIENTE
    public function eliminarfuerte() {

        $sql = "DELETE FROM clientes WHERE id = ?";

        $stmt = $this->conexion->prepare($sql);

        $stmt->bind_param("i", $this->id);

        return $stmt->execute();
    }
}
