import { cn } from '@/lib/utils';

interface BrandNameProps {
    /** Applied to the outer span — controls size/weight/base color for "Nobel". */
    className?: string;
    /** Background context — picks the correct "IQ" accent color and muted "Technologies" tone. */
    variant?: 'onLight' | 'onDark';
    /** Render "Nobel"+"IQ" only, without "Technologies". */
    short?: boolean;
    /** Give "Technologies" its own muted tone (logo/heading contexts). Off = inherits the surrounding text color, for inline body-copy mentions. */
    accent?: boolean;
}

/**
 * Renders "NobelCraft Technologies" matching the brand logo: "NobelCraft"
 * inherits the surrounding text color (navy on light backgrounds, white on
 * dark ones, via the caller's className — same as the logo mark's solid
 * wordmark), while "Technologies" gets its own muted tone, matching the
 * lighter grey weight used in the logo lockup.
 */
export default function BrandName({ className, variant = 'onLight', short = false, accent = true }: BrandNameProps) {
    const mutedColor = variant === 'onDark' ? 'text-white/60' : 'text-[#5B6472]';

    return (
        <span className={cn(className)}>
            NobelCraft
            {!short && (
                accent ? (
                    <span className={cn('font-normal', mutedColor)}> Technologies</span>
                ) : (
                    ' Technologies'
                )
            )}
        </span>
    );
}
