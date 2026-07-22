-- Importe este arquivo pelo phpMyAdmin (aba "Importar")
-- ou copie/cole na aba "SQL" com o banco selecionado.

CREATE DATABASE IF NOT EXISTS u507740973_boas_vindas
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE u507740973_boas_vindas;

CREATE TABLE IF NOT EXISTS visitantes (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome           VARCHAR(150)      NOT NULL,
  telefone       VARCHAR(30)       NULL,
  idade          TINYINT UNSIGNED  NULL,
  estado_civil   VARCHAR(50)       NULL,
  como_conheceu  VARCHAR(50)       NULL,
  criado_em      DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP,

  INDEX idx_criado_em (criado_em)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;