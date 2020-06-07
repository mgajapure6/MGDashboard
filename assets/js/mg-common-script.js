$(".nano").nanoScroller({
    preventPageScrolling: true
});

$('#right-settings-offcanvas').offcanvas({
    modifiers: "right,overlay",
    triggerButton: '.open-setting-offcanvas-link'
});

$('.settings-offcanvas .font').on('click', function() {
    $('.settings-offcanvas .font').removeClass('active');
    $(this).addClass('active');
    var classes = $("body").attr("class").split(' ');
    $.each(classes, function(i, c) {
        if (c.indexOf("font-") == 0) {
            $("body").removeClass(c);
        }
    });
    $("body").addClass($(this).attr('font-type'));
});