import '../main.css';


function ImageGallery () {
    return(
        <picture>
            <img
                src="/img/charmander.webp"
                alt="Foto Charmander"
                srcSet="/img/charmander.webp 480w, /img/charmander.webp 720w, /img/charmander.webp 1440w"
                loading="lazy"
            />
            <img
                src="/img/blastoise.webp"
                alt="Foto blastoise"
                srcSet="/img/blastoise.webp 480w, /img/blastoise.webp 720w, /img/blastoise.webp 1440w"
                loading="lazy"
            />
            <img
                src="/img/bulbasur.webp"
                alt="Foto bulbasur"
                srcSet="/img/bulbasur.webp 480w, /img/bulbasur.webp 720w, /img/bulbasur.webp 1440w"
                loading="lazy"
            />
            <img
                src="/img/klink.webp"
                alt="Foto klink"
                srcSet="/img/klink.webp 480w, /img/klink.webp 720w, /img/klink.webp 1440w"
                loading="lazy"
            />
            <img
                src="/img/magnemite.webp"
                alt="Foto magnemite"
                srcSet="/img/magnemite.webp 480w, /img/magnemite.webp 720w, /img/magnemite.webp 1440w"
                loading="lazy"
            />
            <img
                src="/img/wartortle.webp"
                alt="Foto wartortle"
                srcSet="/img/wartortle.webp 480w, /img/wartortle.webp 720w, /img/wartortle.webp 1440w"
                loading="lazy"
            />
            <img
                src="/img/snivy.webp"
                alt="Foto snivy"
                srcSet="/img/snivy.webp 480w, /img/snivy.webp 720w, /img/snivy.webp 1440w"
                loading="lazy"
            />
            <img
                src="/img/oshawot.webp"
                alt="Foto oshawot"
                srcSet="/img/oshawot.webp 480w, /img/oshawot.webp 720w, /img/oshawot.webp 1440w"
                loading="lazy"
            />
            <img
                src="/img/charmander.webp"
                alt="Foto Charmander"
                srcSet="/img/charmander.webp 480w, /img/charmander.webp 720w, /img/charmander.webp 1440w"
                loading="lazy"
            />
        </picture>
    )
}


export default ImageGallery;