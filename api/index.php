<?php

    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
    header("Content-Type: application/json; charset=UTF-8");
    
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit();
    }

    include("./database.php");
    $db = DatabaseConnect::connexion();

    function generateNumEmp() {
        $con = databaseConnect::connexion();
        $stmt = $con->query("SELECT numemp FROM employee ORDER BY numemp DESC LIMIT 1");
        $lastNum = $stmt->fetchColumn();

        if (!$lastNum) {
            return 'EMP001';
        }

        $num = (int)substr($lastNum, 3);
        return 'EMP' . str_pad($num + 1, 3, '0', STR_PAD_LEFT);
    }

    // Récupération méthode
    $method = $_SERVER['REQUEST_METHOD'];
    $data = json_decode(file_get_contents("php://input"), true);

    switch ($method) {
        case "GET":
            try {
                if (isset($_GET['stats'])) {
                    // Statistiques salariales
                    $stmt = $db->prepare('SELECT MIN(jour*taux) AS salaire_min, MAX(jour*taux) AS salaire_max, SUM(jour*taux) AS salaire_total FROM employee');
                    $stmt->execute();
                    $result = $stmt->fetch(PDO::FETCH_ASSOC);
                    echo json_encode($result);
                }
                else {
                    // Liste des employés
                    $stmt = $db->prepare("SELECT * FROM employee");
                    $stmt->execute();
                    $result = $stmt->fetchAll(PDO::FETCH_ASSOC);
                    echo json_encode($result);
                }
            } 
            catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(["error" => $e->getMessage()]);
            }
            break;

        case "POST":
            if (!$data) {
                http_response_code(400);
                echo json_encode(['status' => 0, 'message' => 'Données JSON invalides']);
                exit();
            }

            // AJOUT EMPLOYÉ
            elseif (isset($data['nom'], $data['jour'], $data['taux'])) {
                try {
                    $numEmp = generateNumEmp();
                    $stmt = $db->prepare("INSERT INTO employee (numemp, nom, jour, taux) VALUES (:numEmp, :nom, :jour, :taux)");
                    $stmt->execute([
                        'numEmp' => $numEmp,
                        'nom' => $data['nom'],
                        'jour' => $data['jour'],
                        'taux' => $data['taux']
                    ]);
                    echo json_encode(['status' => 1, 'message' => 'Employé ajouté']);
                } catch (PDOException $e) {
                    http_response_code(500);
                    echo json_encode(['status' => 0, 'message' => $e->getMessage()]);
                }
                break;
            } else {
                http_response_code(400);
                echo json_encode(['status' => 0, 'message' => 'Champs manquants ou invalides']);
            }
            break;

        case "PUT":
            if (isset($data['numemp'], $data['nom'], $data['jour'], $data['taux'])) {
                try {
                    $stmt = $db->prepare("UPDATE employee SET nom = :nom, jour = :jour, taux = :taux WHERE numemp = :numemp");
                    $stmt->execute([
                        'numemp' => $data['numemp'],
                        'nom' => $data['nom'],
                        'jour' => $data['jour'],
                        'taux' => $data['taux']
                    ]);
                    echo json_encode(['status' => 1, 'message' => 'Mise à jour réussie']);
                } catch (PDOException $e) {
                    http_response_code(500);
                    echo json_encode(['status' => 0, 'message' => $e->getMessage()]);
                }
            } else {
                http_response_code(400);
                echo json_encode(['status' => 0, 'message' => 'Champs invalides pour la mise à jour']);
            }
            break;

        case "DELETE":
            if (isset($data['numemp'])) {
                try {
                    $stmt = $db->prepare("DELETE FROM employee WHERE numemp = :numemp");
                    $stmt->execute(['numemp' => $data['numemp']]);
                    echo json_encode(['status' => 1, 'message' => 'Suppression réussie']);
                } catch (PDOException $e) {
                    http_response_code(500);
                    echo json_encode(['status' => 0, 'message' => $e->getMessage()]);
                }
            } else {
                http_response_code(400);
                echo json_encode(['status' => 0, 'message' => 'numEmp manquant pour la suppression']);
            }
            break;

        default:
            http_response_code(405);
            echo json_encode(['status' => 0, 'message' => 'Méthode non autorisée']);
            break;
    }
