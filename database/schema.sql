-- Nerqiva – Decision Intelligence & Business Analytics Platform
-- SQL-compatible relational schema aligned with Laravel / MySQL / PostgreSQL

CREATE TABLE departments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL UNIQUE,
    code VARCHAR(32) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE datasets (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    dataset_code VARCHAR(32) NOT NULL UNIQUE,
    name VARCHAR(180) NOT NULL,
    category VARCHAR(120) NOT NULL,
    department_id BIGINT UNSIGNED NOT NULL,
    record_count INT UNSIGNED NOT NULL DEFAULT 0,
    reporting_period VARCHAR(32) NOT NULL,
    source_type ENUM('Manual Entry', 'CSV Upload', 'Structured Sheet') NOT NULL DEFAULT 'Manual Entry',
    status ENUM('Verified', 'In Review', 'Updated') NOT NULL DEFAULT 'In Review',
    summary TEXT NULL,
    last_updated DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE business_metrics (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    dataset_id BIGINT UNSIGNED NULL,
    department_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(180) NOT NULL,
    category VARCHAR(120) NOT NULL,
    metric_value DECIMAL(18, 4) NOT NULL,
    unit VARCHAR(32) NULL,
    reporting_period VARCHAR(32) NOT NULL,
    source_reference VARCHAR(180) NULL,
    recorded_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (dataset_id) REFERENCES datasets(id) ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE kpis (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    kpi_code VARCHAR(32) NOT NULL UNIQUE,
    department_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(180) NOT NULL,
    category VARCHAR(120) NOT NULL,
    definition TEXT NOT NULL,
    current_value DECIMAL(18, 4) NOT NULL,
    target_value DECIMAL(18, 4) NOT NULL,
    unit VARCHAR(32) NULL,
    performance_pct DECIMAL(6, 2) NOT NULL,
    reporting_period VARCHAR(32) NOT NULL,
    owner_name VARCHAR(150) NULL,
    status ENUM('On Track', 'Watch', 'Below Target', 'Exceeded') NOT NULL DEFAULT 'On Track',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE analytical_observations (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    observation_code VARCHAR(32) NOT NULL UNIQUE,
    kpi_id BIGINT UNSIGNED NULL,
    dataset_id BIGINT UNSIGNED NULL,
    department_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(255) NOT NULL,
    analysis_summary TEXT NOT NULL,
    reporting_period VARCHAR(32) NOT NULL,
    author_name VARCHAR(150) NULL,
    impact_level ENUM('High', 'Medium', 'Informational') NOT NULL DEFAULT 'Medium',
    observed_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (kpi_id) REFERENCES kpis(id) ON DELETE SET NULL,
    FOREIGN KEY (dataset_id) REFERENCES datasets(id) ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE decisions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    decision_code VARCHAR(32) NOT NULL UNIQUE,
    observation_id BIGINT UNSIGNED NULL,
    kpi_id BIGINT UNSIGNED NULL,
    department_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(255) NOT NULL,
    summary TEXT NOT NULL,
    decision_owner VARCHAR(150) NOT NULL,
    priority ENUM('Critical', 'High', 'Medium', 'Low') NOT NULL DEFAULT 'Medium',
    status ENUM('Approved', 'In Progress', 'Under Review', 'Completed') NOT NULL DEFAULT 'Under Review',
    decision_date DATE NOT NULL,
    progress_pct TINYINT UNSIGNED NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (observation_id) REFERENCES analytical_observations(id) ON DELETE SET NULL,
    FOREIGN KEY (kpi_id) REFERENCES kpis(id) ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE follow_up_actions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    action_code VARCHAR(32) NOT NULL UNIQUE,
    decision_id BIGINT UNSIGNED NOT NULL,
    department_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(255) NOT NULL,
    assigned_person VARCHAR(150) NOT NULL,
    deadline DATE NOT NULL,
    progress_pct TINYINT UNSIGNED NOT NULL DEFAULT 0,
    status ENUM('Planned', 'In Progress', 'Completed', 'At Risk') NOT NULL DEFAULT 'Planned',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (decision_id) REFERENCES decisions(id) ON DELETE CASCADE,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE demo_requests (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    business_email VARCHAR(190) NOT NULL,
    company_name VARCHAR(180) NOT NULL,
    job_role VARCHAR(120) NOT NULL,
    industry VARCHAR(120) NOT NULL,
    organization_size VARCHAR(64) NOT NULL,
    department_count VARCHAR(64) NOT NULL,
    main_challenge VARCHAR(180) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    request_type ENUM('demo', 'message') NOT NULL DEFAULT 'demo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
