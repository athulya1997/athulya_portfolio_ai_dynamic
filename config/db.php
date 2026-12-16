<?php
/**
 * MySQL PDO Database Configuration for athulya_portfolio
 */

define('DB_HOST', getenv('DB_HOST') ?: '127.0.0.1');
define('DB_PORT', getenv('DB_PORT') ?: '3306');
define('DB_NAME', getenv('DB_NAME') ?: 'athulya_portfolio');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') !== false ? getenv('DB_PASS') : '');
define('DB_CHARSET', 'utf8mb4');
define('DB_SSL', getenv('DB_SSL') !== false ? getenv('DB_SSL') : '');
define('DB_SSL_CA', getenv('DB_SSL_CA') !== false ? getenv('DB_SSL_CA') : '');

/**
 * Returns a shared PDO connection instance.
 */
function getDB(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=%s',
        DB_HOST,
        DB_PORT,
        DB_NAME,
        DB_CHARSET
    );

    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];

    $useSsl = in_array(strtolower((string) DB_SSL), ['1', 'true', 'yes', 'on'], true)
        || (DB_SSL === '' && !in_array(DB_HOST, ['127.0.0.1', 'localhost'], true) && DB_PORT !== '3306');

    if ($useSsl && defined('PDO::MYSQL_ATTR_SSL_CA')) {
        $caCandidates = array_filter([
            DB_SSL_CA,
            '/etc/ssl/certs/ca-certificates.crt',
            '/etc/pki/tls/certs/ca-bundle.crt',
        ]);
        foreach ($caCandidates as $caPath) {
            if (is_file($caPath)) {
                $options[PDO::MYSQL_ATTR_SSL_CA] = $caPath;
                break;
            }
        }
        if (defined('PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT')) {
            $options[PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT] = false;
        }
    }

    $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
    return $pdo;
}
