INSERT INTO users (name, email) VALUES ('Tamirat','tambel23@gmail.com'), ('Daniel','dani@gmail.com');

INSERT INTO projects (name, description, owner_id) VALUES ('Website','Website rebuild',1), ('CRM','CRM integration',2);

INSERT INTO tasks (project_id, title, description, assignee_id, status, due_date)
VALUES (1,'Wireframes','Create wireframes',1,'todo','2025-12-15'),
(1,'Header','Implement header',2,'todo','2025-12-18');