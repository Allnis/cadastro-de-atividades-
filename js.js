let tarefas = JSON.parse(localStorage.getItem("tarefas") || "[]");

        function salvarLocal() {
            localStorage.setItem("tarefas", JSON.stringify(tarefas));
        }

        function renderizar() {
            let lista = document.getElementById("lista");
            lista.innerHTML = "";

            tarefas.forEach((t, i) => {
                let div = document.createElement("div");
                div.className = "tarefa";
                if (t.concluida) div.classList.add("concluida");

                div.innerHTML = `
                    <div class="info">
                        <b>${t.titulo}</b><br>
                        <small>${t.data}</small>
                    </div>

                    <div class="botoes">
                        <button class="btn-concluir" onclick="concluir(${i})">✔</button>
                        <button class="btn-excluir" onclick="excluir(${i})">🗑</button>
                    </div>
                `;

                lista.appendChild(div);
            });
        }

        function addTarefa() {
            let titulo = document.getElementById("titulo").value;
            let data = document.getElementById("data").value;

            if (titulo.trim() === "") {
                alert("Digite um título!");
                return;
            }

            tarefas.push({
                titulo,
                data,
                concluida: false
            });

            salvarLocal();
            renderizar();

            document.getElementById("titulo").value = "";
            document.getElementById("data").value = "";
        }

        function concluir(index) {
            tarefas[index].concluida = !tarefas[index].concluida;
            salvarLocal();
            renderizar();
        }

        function excluir(index) {
            tarefas.splice(index, 1);
            salvarLocal();
            renderizar();
        }

        renderizar();