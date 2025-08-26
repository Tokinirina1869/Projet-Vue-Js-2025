<?php
// ✅ CORS complet pour React
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

// ✅ Gestion préflight OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ✅ Connexion base de données
include("./database.php");
$db = databaseConnect::connexion();

// ✅ Fonction pour générer un identifiant unique pour un employé
function generateNumEmp() {
    $con = databaseConnect::connexion();
    $stmt = $con->query("SELECT numEmp FROM employee ORDER BY numEmp DESC LIMIT 1");
    $lastNum = $stmt->fetchColumn();

    if (!$lastNum) {
        return 'EMP001';
    }

    $num = (int)substr($lastNum, 3);
    return 'EMP' . str_pad($num + 1, 3, '0', STR_PAD_LEFT);
}

// ✅ Récupération méthode
$method = $_SERVER['REQUEST_METHOD'];
$data = json_decode(file_get_contents("php://input"), true);

switch ($method) {

    case "GET":
        try {
            if (isset($_GET['stats'])) {
                // Statistiques salariales
                $stmt = $db->prepare("SELECT MIN(jour * taux) AS salaire_min, MAX(jour * taux) AS salaire_max, SUM(jour * taux) AS salaire_total FROM EMPLOYEE");
                $stmt->execute();
                $result = $stmt->fetch(PDO::FETCH_ASSOC);
                echo json_encode($result);
            } else {
                // Liste des employés
                $stmt = $db->prepare("SELECT * FROM EMPLOYEE");
                $stmt->execute();
                $result = $stmt->fetchAll(PDO::FETCH_ASSOC);
                echo json_encode($result);
            }
        } catch (PDOException $e) {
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

        // ✅ INSCRIPTION
        if (isset($data["nom"], $data["email"], $data["motdepasse"])) {
            try {
                $nom = htmlspecialchars(trim($data["nom"]));
                $email = htmlspecialchars(trim($data["email"]));
                $motdepasse = htmlspecialchars(trim($data["motdepasse"])); // Pas de hash ici

                if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
                    http_response_code(400);
                    echo json_encode(['status' => 0, 'message' => 'Email invalide']);
                    exit();
                }

                if (strlen($motdepasse) < 4) {
                    http_response_code(400);
                    echo json_encode(['status' => 0, 'message' => 'Mot de passe trop court']);
                    exit();
                }

                // Vérifier l'unicité de l'email
                $stmt = $db->prepare("SELECT id FROM user WHERE email = :email");
                $stmt->execute(['email' => $email]);
                if ($stmt->fetch()) {
                    http_response_code(409);
                    echo json_encode(['status' => 0, 'message' => 'Email déjà utilisé']);
                    exit();
                }

                // ✅ Email personnalisé : minuscules + terminaison
                if (!preg_match('/^[a-z0-9._%+-]+@(gmail\.com|[a-z0-9.-]+\.fr)$/', $email)) {
                    http_response_code(400);
                    echo json_encode(['status' => 0, 'message' => 'Email invalide : utilisez uniquement des minuscules et terminaisons @gmail.com ou .fr']);
                    exit();
                }
                // Insertion utilisateur
                $stmt = $db->prepare("INSERT INTO user (nom, email, motdepasse) VALUES (:nom, :email, :motdepasse)");
                $stmt->execute([
                    'nom' => $nom,
                    'email' => $email,
                    'motdepasse' => $motdepasse
                ]);

                http_response_code(201);
                echo json_encode(['status' => 1, 'message' => 'Inscription réussie']);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['status' => 0, 'message' => 'Erreur serveur: ' . $e->getMessage()]);
            }
            break;
        }

        // ✅ CONNEXION
        elseif (isset($data["email"], $data["motdepasse"])) {
            try {
                $email = htmlspecialchars(trim($data["email"]));
                $motdepasse = htmlspecialchars(trim($data["motdepasse"]));

                $stmt = $db->prepare("SELECT * FROM user WHERE email = :email AND motdepasse = :motdepasse");
                $stmt->execute(['email' => $email, 'motdepasse' => $motdepasse]);
                $user = $stmt->fetch(PDO::FETCH_ASSOC);

                if ($user) {
                    echo json_encode(['status' => 1, 'message' => 'Connexion réussie', 'user' => $user]);
                } else {
                    echo json_encode(['status' => 0, 'message' => 'Email ou mot de passe incorrect']);
                }
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['status' => 0, 'message' => 'Erreur serveur: ' . $e->getMessage()]);
            }
            break;
        }

        // ✅ AJOUT EMPLOYÉ
        elseif (isset($data['nom'], $data['jour'], $data['taux'])) {
            try {
                $numEmp = generateNumEmp();
                $stmt = $db->prepare("INSERT INTO EMPLOYEE (numEmp, nom, jour, taux) VALUES (:numEmp, :nom, :jour, :taux)");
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
        if (isset($data['numEmp'], $data['nom'], $data['jour'], $data['taux'])) {
            try {
                $stmt = $db->prepare("UPDATE EMPLOYEE SET nom = :nom, jour = :jour, taux = :taux WHERE numEmp = :numEmp");
                $stmt->execute([
                    'numEmp' => $data['numEmp'],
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
        if (isset($data['numEmp'])) {
            try {
                $stmt = $db->prepare("DELETE FROM EMPLOYEE WHERE numEmp = :numEmp");
                $stmt->execute(['numEmp' => $data['numEmp']]);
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
