feather.replace();

if ($('.mgg-sidebar-backdrop').length === 0) {
    $('body').append('<div class="mgg-sidebar-backdrop"></div>');
}

$(".nano").nanoScroller({
    preventPageScrolling: true,
});



$('body').on('mouseenter', 'aside.mgg-sidebar.sm .mgg-sidebar-body', function(e) {
    $(this).parent().addClass('hover');
})

$('body').on('mouseleave', 'aside.mgg-sidebar.sm .mgg-sidebar-body', function(e) {
    $(this).parent().removeClass('hover');
})



$('.toggle-sidebar').on('click', function(e) {
    e.preventDefault()

    if (window.matchMedia('(min-width: 992px)').matches) {
        $(this).closest('.mgg-sidebar').toggleClass('sm');
        $('body').toggleClass('sidebar-mini');
    } else {
        $('body').toggleClass('show-sidebar-overlay');
    }

    //asideBody.update()
});

$('.mgg-sidebar-backdrop').on('click', function() {
    $('body').removeClass('show-sidebar-overlay');
});


$(window).resize(function() {
    if ($(window).width() < 992) {
        $('.mgg-sidebar').removeClass('sm');
        $('body').removeClass('sidebar-mini');
    } else if ($(window).width() > 992) {
        $('.mgg-sidebar').addClass('sm');
        $('body').addClass('sidebar-mini');
    }

}).trigger('resize');






$(".sidebar-navigation li.active > ul").slideDown(200);
$(".sidebar-navigation a").on("click", function(e) {
    var a = $(this);
    if ($(this).next().is("ul.open")) {
        $(this).parent().find("ul.open").slideUp(200);
        $(this).parent().find("ul.open").toggleClass('open');
    } else {
        $(this).parent().find("ul").slideDown(200);
        $(this).parent().find("ul").toggleClass('open');
    }
    //$(this).next().is("ul") ? a.parent().find("ul").slideDown(200) : null;
    //  (e.preventDefault(), a.parent().hasClass("active") ? (a.parent().removeClass("active"), a.next().slideUp(200)) : (a.parent().parent().find(".active ul").slideUp(200), a.parent().parent().find("li").removeClass("active"), a.parent().toggleClass("active"), a.next().slideToggle(200))) : (a.parent().parent().find(".active ul").slideUp(200), a.parent().parent().find("li").removeClass("active"), a.parent().addClass("active"))
});

// to close all open dropdown and collapse menus
$(document).on("click", function(e) {
    var a = $(e.target);
    !0 === $(".m-header-submenu").hasClass("active") && !a.hasClass("m-submenu-toggle") && a.parents(".m-header-submenu").length < 1 && $(".m-header-submenu").removeClass("active"), a.parents(".m-search-bar").length < 1 && !a.hasClass("m-search-bar") && !a.parent().hasClass("m-search-toggle") && !a.hasClass("m-search-toggle") && $(".m-search-bar").removeClass("active")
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


$('.show-code').on('click', function() {
    $(this).closest('.card').find('.card-body:first .design').toggleClass('d-none');
    $(this).closest('.card').find('.card-body:first .code').toggleClass('d-none');
});