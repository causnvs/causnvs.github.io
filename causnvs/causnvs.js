// custom traj
$("#custom_traj-selector-temp-option").html($('#custom_traj-selector option:selected').text());
$('#custom_traj-selector').width($("#custom_traj-selector-temp").width());

$('#custom_traj-selector').change(function(){
    $("#custom_traj-selector-temp-option").html($('#custom_traj-selector option:selected').text());
    $(this).width($("#custom_traj-selector-temp").width());

    var label = $('#custom_traj-selector').val()

    var custom_input = document.getElementById('custom_input');
    custom_input.src = 'causnvs/custom_traj/' + label + '/input.mp4'

    var custom_forward = document.getElementById('custom_forward');
    custom_forward.src = 'causnvs/custom_traj/' + label + '/forward.mp4'

    var custom_backward = document.getElementById('custom_backward');
    custom_backward.src = 'causnvs/custom_traj/' + label + '/back.mp4'

    var custom_rotate = document.getElementById('custom_rotate');
    custom_rotate.src = 'causnvs/custom_traj/' + label + '/rotate.mp4'

    var custom_rotate_back = document.getElementById('custom_rotate_back');
    custom_rotate_back.src = 'causnvs/custom_traj/' + label + '/rotate_back.mp4'

});


// dl3dv
$("#dl3dv-selector-temp-option").html($('#dl3dv-selector option:selected').text());
$('#dl3dv-selector').width($("#dl3dv-selector-temp").width());

$('#dl3dv-selector').change(function(){
    $("#dl3dv-selector-temp-option").html($('#dl3dv-selector option:selected').text());
    $(this).width($("#dl3dv-selector-temp").width());

    var label = $('#dl3dv-selector').val()

    var dl3dv = document.getElementById('dl3dv');
    dl3dv.src = 'causnvs/viz/dl3dv_more_' + label + '-1.png'
});

// re10k
$("#re10k-selector-temp-option").html($('#re10k-selector option:selected').text());
$('#re10k-selector').width($("#re10k-selector-temp").width());

$('#re10k-selector').change(function(){
    $("#re10k-selector-temp-option").html($('#re10k-selector option:selected').text());
    $(this).width($("#re10k-selector-temp").width());

    var label = $('#re10k-selector').val()

    var re10k = document.getElementById('re10k');
    re10k.src = 'causnvs/viz/re10k_more_cmp_' + label + '-1.png'
});