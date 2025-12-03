document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    
    const usuarioCorreto = "2023";
    const senhaCorreta = "1234";

    if (usuario === usuarioCorreto && senha === senhaCorreta) {
        alert("parabens");
        window.location.href = "dashboard.html"; 
    } else {
        document.getElementById("mensagem").innerText = 
            "❌ tente novamente";
        document.getElementById("mensagem").style.color = "red";
    }
});

