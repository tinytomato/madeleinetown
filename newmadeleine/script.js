

//working on getting multiple items to change based on hover

const lpath = document.getElementById('leftpath');
const base = document.getElementById('rockmenu');
const R3L = document.getElementById('R3L');
const igneous = document.getElementById('igneous');
const itext = document.getElementById('igtext');

lpath.addEventListener('mouseenter', () => {
    R3L.style.cssText = 'opacity: 1; transition: .2s';
    igneous.style.cssText = 'opacity: 1; transition: .5s';
    itext.style.cssText = 'opacity: 1; transition: .5s';
});

lpath.addEventListener('mouseleave', () => {
    R3L.style.cssText = 'opacity: 0; transition: .2s';
    igneous.style.cssText = 'opacity: 0; transition: .5s';
    itext.style.cssText = 'opacity: 0; transition: .5s';
});

const cpath = document.getElementById('centerpath');
const R3C = document.getElementById('R3C');
const sedimentary = document.getElementById('sedimentary');
const stext = document.getElementById('sedtext');

cpath.addEventListener('mouseenter', () => {
    R3C.style.cssText = 'opacity: 1; transition: .2s';
    sedimentary.style.cssText = 'opacity: 1; transition: .5s';
    stext.style.cssText = 'opacity: 1; transition: .5s';
});

cpath.addEventListener('mouseleave', () => {
    R3C.style.cssText = 'opacity: 0; transition: .2s';
    sedimentary.style.cssText = 'opacity: 0; transition: .5s';
    stext.style.cssText = 'opacity: 0; transition: .5s';
});

const rpath = document.getElementById('rightpath');
const R3R = document.getElementById('R3R');
const metamorphic = document.getElementById('metamorphic');
const mtext = document.getElementById('mettext');

rpath.addEventListener('mouseenter', () => {
    R3R.style.cssText = 'opacity: 1; transition: .2s';
    metamorphic.style.cssText = 'opacity: 1; transition: .5s';
    mtext.style.cssText = 'opacity: 1; transition: .5s';
});

rpath.addEventListener('mouseleave', () => {
    R3R.style.cssText = 'opacity: 0; transition: .2s';
    metamorphic.style.cssText = 'opacity: 0; transition: .5s';
    mtext.style.cssText = 'opacity: 0; transition: .5s';
});
