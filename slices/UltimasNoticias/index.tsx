import type { Content } from "@prismicio/client";
import { UltimasNoticiasSlider } from "@/components/UltimasNoticiasSlider";

export const UltimasNoticias = ({ slice }: { slice: Content.UltimasNoticiasSlice }) => {
    const slides = slice.primary.slides ?? [];
    if (!slides.length) return null;

    return <div className="UltimasNoticias" data-slice-type={slice?.slice_type} data-slice-variation={slice?.variation}>
        <div className="container"><UltimasNoticiasSlider slides={slides} /></div>
    </div>;
};

export default UltimasNoticias;
