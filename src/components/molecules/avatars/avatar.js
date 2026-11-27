import { Div, Span } from '@base-framework/atoms';
import { Atom } from '@base-framework/base';
import { Image } from '../../atoms/image.js';

/**
 * AvatarImage
 *
 * Creates an image element for the avatar, hiding it on error.
 *
 * @param {object} props
 * @returns {object}
 */
// @ts-ignore
const AvatarImage = Atom(({ src, alt }) =>
{
	if (!src)
	{
		return null;
	}

	/**
	 * If we are not watching and the url doesn't look
	 * like a path, skip rendering the image.
	 */
	if (src.indexOf('.') === -1 && src.indexOf('[[') === -1)
	{
		return null;
	}

	return Image({
		src,
		alt,
		class: 'rounded-full'
	});
});

/**
 * Returns the initials of the name (e.g., "John Doe" => "JD").
 *
 * @param {string} name
 * @returns {string}
 */
const getInitials = (name) =>
{
	if (!name)
	{
		return name;
	}

	if (Array.isArray(name))
	{
		name = name.join(' ');
	}

	if (typeof name !== 'string')
	{
		name = String(name);
	}

	// strip anything that isn't a letter or number (e.g. "Quinn (AI)" => "Quinn AI")
	const words = name
		.split(/\s+/)
		.map((word) => word.replace(/[^\p{L}\p{N}]/gu, ''))
		.filter(Boolean);

	if (words.length === 0)
	{
		return '';
	}

	// a single word: keep it if it's already initials (e.g. "JD"), else use its first letter
	if (words.length === 1)
	{
		const word = words[0];
		return (word.length <= 2 ? word : word.charAt(0)).toUpperCase();
	}

	// first and last word initials, capped at two characters
	const first = words[0].charAt(0);
	const last = words[words.length - 1].charAt(0);
	return (first + last).toUpperCase();
};

/**
 * Ensures fallback text is at most 2 characters (initials).
 *
 * @param {string} fallbackText
 * @returns {string}
 */
const checkFallbackLength = (fallbackText) =>
{
	if (!fallbackText)
	{
		return fallbackText;
	}
	return getInitials(fallbackText);
};

/**
 * WatcherSpan
 *
 * A span that dynamically updates to display fallback text or initials.
 *
 * @param {string} watcherFallback - the property to watch
 * @returns {object}
 */
const WatcherSpan = (watcherFallback) =>
{
	return Span([watcherFallback, (value, ele) => {
		ele.textContent = checkFallbackLength(value);
	}]);
};

/**
 * Maps avatar size to a specific height/width class.
 */
const sizeMap = {
	xs: 'h-6 w-6',
	sm: 'h-8 w-8',
	md: 'h-12 w-12',
	lg: 'h-16 w-16',
	xl: 'h-24 w-24',
	'2xl': 'h-32 w-32',
	'3xl': 'h-48 w-48',
	'4xl': 'h-64 w-64',
	default: 'h-12 w-12'
};

/**
 * Maps avatar size to a font-size class for fallback text.
 */
const fontSizeMap = {
	xs: 'text-[7px]',
	sm: 'text-xs',
	md: 'text-base',
	lg: 'text-xl',
	xl: 'text-2xl',
	'2xl': 'text-3xl',
	'3xl': 'text-4xl',
	'4xl': 'text-5xl',
	default: 'text-base'
};

/**
 * Returns the appropriate class for the avatar size (height/width).
 *
 * @param {string} size
 * @returns {string}
 */
const getSize = (size) => sizeMap[size] || sizeMap.default;

/**
 * Returns the appropriate class for the fallback font size.
 *
 * @param {string} size
 * @returns {string}
 */
const getFontSizeClass = (size) => fontSizeMap[size] || fontSizeMap.default;

/**
 * AvatarFallback
 *
 * Creates the fallback element (initials or watcherspan) with
 * background color, text color, etc., plus a dynamic font size.
 *
 * @param {string|null} fallbackText
 * @param {string|null} [watcherFallback=null]
 * @param {string} [size='md']
 * @returns {object}
 */
const AvatarFallback = (fallbackText, watcherFallback = null, size = 'md') =>
{
	const finalText = checkFallbackLength(fallbackText ? String(fallbackText) : '');
	const fontSizeClass = getFontSizeClass(size);

	return Div({
		class: `
			flex items-center justify-center w-full h-full rounded-full
			bg-muted text-muted-foreground font-medium
			${fontSizeClass}
		`
	},
	[
		(watcherFallback)
			? WatcherSpan(watcherFallback)
			: Span({ class: 'uppercase' }, finalText)
	]);
};

/**
 * Avatar
 *
 * Creates an avatar with optional image. If the image fails or is absent,
 * shows fallback text/initials, with font size based on the avatar size.
 *
 * @param {object} props
 *   @prop {string|null} src
 *   @prop {string|null} alt
 *   @prop {string|null} fallbackText
 *   @prop {string|null} watcherFallback
 *   @prop {string} size
 * @returns {object}
 */
// @ts-ignore
export const Avatar = Atom(({ src, alt, fallbackText, watcherFallback, size }) =>
{
	const sizeClass = getSize(size);

	return Div({
		class: `relative flex shrink-0 items-center justify-center ${sizeClass}`
	},
	[
		AvatarImage({ src, alt }),
		AvatarFallback(fallbackText, watcherFallback, size)
	]);
});
