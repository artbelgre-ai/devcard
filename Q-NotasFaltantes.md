O que ainda falta no DevCard

Front-end

Dashboard
Perfil
DevCard
Funcionário
Crachá
ADM

Status:

100% concluído


Laravel
0%

PostgreSQL
0%

Relacionamento Eloquent
0%

Migrations
0%

Models
0%

Controllers
0%

Blade
0%

--- Estrutura final esperada do projeto apos integração ao laravel  --- 

devcard/

app/
 ├─ Models/
 │   ├─ Funcionario.php
 │   └─ Cracha.php

app/Http/Controllers/
 ├─ FuncionarioController.php
 └─ CrachaController.php

database/migrations/
 ├─ create_funcionarios_table.php
 └─ create_crachas_table.php

resources/views/

 ├─ funcionarios/
 │   ├─ index.blade.php
 │   ├─ create.blade.php
 │   └─ edit.blade.php

 └─ crachas/
     ├─ index.blade.php
     ├─ create.blade.php
     └─ edit.blade.php

routes/
 └─ web.php


 CHECKLIST ATUAL

 CRUDs

Funcionário
✅ Cadastrar
✅ Editar
✅ Excluir
✅ Atualizar tabela após operações
✅ Botões funcionando
✅ Sem erros no console

Crachá
✅ Cadastrar
✅ Editar
✅ Excluir
✅ Atualizar tabela após operações
✅ Botões funcionando
✅ Sem erros no console