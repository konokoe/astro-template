// アニメーション
export const animation = {
	"spin-slow": "spin 3s linear infinite",
	"menu-button-top": "menuButtonTop 0.3s ease forwards",
	"menu-button-middle": "menuButtonMiddle 0.3s ease forwards",
	"menu-button-bottom": "menuButtonBottom 0.3s ease forwards",
	"menu-button-top-reverse": "menuButtonTopReverse 0.3s ease forwards",
	"menu-button-middle-reverse": "menuButtonMiddleReverse 0.3s ease forwards",
	"menu-button-bottom-reverse": "menuButtonBottomReverse 0.3s ease forwards",
	"fade-in": "fadeIn 0.3s ease forwards",
}

export const keyframes = {
	menuButtonTop: {
		"0%": { transform: "translateY(-0.5rem) rotate(0deg)" },
		"50%": { transform: "translateY(0rem) rotate(0deg)" },
		"100%": { transform: "translateY(0rem) rotate(45deg)" },
	},
	menuButtonMiddle: {
		"0%": { transform: "translate(0rem, 0rem) rotate(0deg)" },
		"50%": { transform: "translate(0rem, 0rem) rotate(0deg)" },
		"100%": { transform: "translate(0rem, 0rem) rotate(-45deg)" },
	},
	menuButtonBottom: {
		"0%": { transform: "translateY(0rem) rotate(0deg)", octonary: 1 },
		"50%": { transform: "translateY(0rem) rotate(0deg)", opacity: 0 },
		"100%": { transform: "translateY(0rem) rotate(0deg)", opacity: 0 },
	},
	menuButtonTopReverse: {
		"0%": { transform: "translateY(0rem) rotate(45deg)" },
		"50%": { transform: "translateY(0rem) rotate(0deg)" },
		"100%": { transform: "translateY(-0.5rem) rotate(0deg)" },
	},
	menuButtonMiddleReverse: {
		"0%": { transform: "translate(0rem, 0rem) rotate(-45deg)" },
		"50%": { transform: "translate(0rem, 0rem) rotate(0deg)" },
		"100%": { transform: "translate(0rem, 0rem) rotate(0deg)" },
	},
	menuButtonBottomReverse: {
		"0%": { transform: "translate(0rem, 0rem) rotate(0deg)", opacity: 0 },
		"50%": { transform: "translate(0rem, 0rem) rotate(0deg)", opacity: 0 },
		"100%": { transform: "translate(0rem, 0.5rem) rotate(0deg)", opacity: 1 },
	},
	fadeIn: {
		"0%": { opacity: 0 },
		"100%": { opacity: 1 },
	},
}
