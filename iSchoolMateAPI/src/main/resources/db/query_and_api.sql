SELECT * FROM public.users
ORDER BY user_id ASC;

CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    user_id VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone_number VARCHAR(15) NOT NULL UNIQUE,

    password_hash VARCHAR(255) NOT NULL,

    role_id BIGINT NOT NULL,

    active BOOLEAN DEFAULT TRUE,

    otp VARCHAR(6),
    otp_expiry TIMESTAMP WITH TIME ZONE,

    last_login_type VARCHAR(20),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_otp_length
        CHECK (otp IS NULL OR otp ~ '^[0-9]{6}$')
);


INSERT INTO users (
    user_id,
    email,
    phone_number,
    password_hash,
    role_id,
    active,
    otp,
    otp_expiry,
    last_login_type
)
VALUES (
    'SADM000001',
    'sanjit@gmail.com',
    '8283845395',
    'S@nju224',
    1,
    TRUE,
    '482731',
    '2026-12-27 19:53:00+05:30',
    'email'
);

http://localhost:8080/ischoolmate/jdkschool/api/auth/generate-password
Request: {
  "password": "S@nju224",
  "email": "sanjit@gmail.com"
}
Response : $2a$12$yHi3mVV.o7oXmBJt7qdjAesCD/eKAhfVDS1o1grqKr.Komd3mv3CG

http://localhost:8080/ischoolmate/jdkschool/api/auth/login
Request: {
  "password": "S@nju224",
  "email": "sanjit@gmail.com"
}
Response: {
    "accessToken": "eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJzYW5qaXRAZ21haWwuY29tIiwidWlkIjoxLCJpYXQiOjE3OTc4NzAxNzMsImV4cCI6MTc5Nzg3Mzc3M30.I5LJNUFGAp_E93QIS5oCVWHgnSHgdDPAd41WbOmp4YvTB2QYGQH17uvSsuNXO198",
    "tokenType": "Bearer",
    "expiresInSeconds": 3600,
    "user": {
        "id": 1,
        "email": "sanjit@gmail.com",
        "fullName": null
    }
}

Authorization: Bearer yJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJzYW5qaXRAZ21haWwuY29tIiwidWlkIjoxLCJpYXQiOjE3OTc4NzExNTYsImV4cCI6MTc5Nzg3NDc1Nn0.MwAkgwDgYfZ1fJDfYWX3viDqdZ265l_irJbBXMsMszh3bTSAJawvZvEIxk0kmIOF


Authorization: Bearer accessTokeneyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJzYW5qaXRAZ21haWwuY29tIiwidWlkIjoxLCJpYXQiOjE3OTc4NzE0MDgsImV4cCI6MTc5Nzg3NTAwOH0.Hqjhf8Nr5EDpKmk3vfv1JKVWBIGWBtuFtslHwRWIc6dDCILPusiq66k2EecjNS1C
