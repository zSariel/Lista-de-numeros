$(document).ready(function () {

    $('#form-tarefa').on('submit', function (e) {
        e.preventDefault();

        const tarefa = $('#input-tarefa').val();

        if (tarefa.trim() !== '') {
            $('#lista-tarefas').append(`<li>${tarefa}</li>`);
            $('#input-tarefa').val('');
        }
    });
    
    $('#lista-tarefas').on('click', 'li', function () {
        $(this).toggleClass('concluida');
    });

});