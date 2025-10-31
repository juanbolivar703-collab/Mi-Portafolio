console.log('script cargado');

$(document).ready(function() {
  $('.modal').on('hidden.bs.modal', function () {
    var iframe = $(this).find('iframe');
    iframe.attr('src', '');
  });

  $('.modal').on('show.bs.modal', function () {
    var iframe = $(this).find('iframe');
    var src = iframe.data('src');
    iframe.attr('src', src);
  });
});


