<?php
    class databaseConnect{

        private static $dbHost = "localhost";
        private static $dbUser = "toky";
        private static $dbPwd = "toky4177";
        private static $dbName = "employe";
        private static $connexion = null;

        public static function connexion()
        {
            try{
                self::$connexion = new PDO("mysql:host=". self::$dbHost.";dbname=".self::$dbName, self::$dbUser, self::$dbPwd);
                echo "✅ Connexion MySQL réussie !";
            }
            catch(PDOException $e){
                die($e->getMessage());
            }
            return self::$connexion;

        }

        public static function disconnect()
        {
            return self::$connexion = null;
        }
    }
    
    

?> 