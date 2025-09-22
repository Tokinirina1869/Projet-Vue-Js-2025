<?php
class DatabaseConnect {

    private static $dbHost = "localhost";
    private static $dbName = "employee";
    private static $dbUser = "tokinirina";
    private static $dbPwd  = "toky";
    private static $connexion = null;

    public static function connexion()
    {
        if (self::$connexion === null) {
            try {
                self::$connexion = new PDO(
                    "pgsql:host=" . self::$dbHost . ";dbname=" . self::$dbName,
                    self::$dbUser, self::$dbPwd,
                    [
                        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                        PDO::ATTR_EMULATE_PREPARES => false
                    ]
                );
            } 
            catch (PDOException $e) {
                die("Erreur de connexion Mysql : " . $e->getMessage());
            }
        }
        return self::$connexion;
    }

    public static function disconnect()
    {
        self::$connexion = null;
    }
}
?>
