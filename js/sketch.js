/**
 * 스케치 화면의 우주 공간 배경(stitch_card_design/우주공간과 동일한 은하수, 초승달, 별, 별똥별, 하단 별빛 무리)을 채웁니다.
 */
(function init_sketch() {
  const root = (window.TodayWordCard = window.TodayWordCard || {});
  const SPACE_MARKUP = "<div aria-hidden=\"true\" style=\"position: absolute; inset: -30%; pointer-events: none; transform: rotate(-34deg); z-index: 0; animation: 150s linear 0s infinite normal none running milkyWayRotate;\"><div style=\"position: absolute; top: 38%; left: -10%; right: -10%; height: 26%; border-radius: 9999px; background: linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.16) 18%, rgba(96, 165, 250, 0.22) 38%, rgba(191, 219, 254, 0.22) 52%, rgba(147, 197, 253, 0.18) 68%, rgba(59, 130, 246, 0.15) 84%, transparent 100%); filter: blur(40px);\"></div><div style=\"position: absolute; top: 44%; left: 0%; right: 0%; height: 14%; border-radius: 9999px; background: linear-gradient(90deg, transparent 5%, rgba(191, 219, 254, 0.18) 28%, rgba(96, 165, 250, 0.24) 50%, rgba(147, 197, 253, 0.18) 72%, transparent 95%); filter: blur(24px);\"></div><div style=\"position: absolute; top: 42%; left: 12%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(191, 219, 254); box-shadow: rgba(191, 219, 254, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.78\"></div><div style=\"position: absolute; top: 48%; left: 16%; width: 1px; height: 1px; border-radius: 9999px; background: rgb(147, 197, 253); box-shadow: rgba(147, 197, 253, 0.6) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.85\"></div><div style=\"position: absolute; top: 45%; left: 21%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(191, 219, 254); box-shadow: rgba(191, 219, 254, 0.7) 0px 0px 6px;\" data-stitch-orig-opacity=\"0.9\"></div><div style=\"position: absolute; top: 53%; left: 24%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(96, 165, 250); box-shadow: rgba(96, 165, 250, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.8\"></div><div style=\"position: absolute; top: 41%; left: 28%; width: 1px; height: 1px; border-radius: 9999px; background: rgb(59, 130, 246); box-shadow: rgba(59, 130, 246, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.8\"></div><div style=\"position: absolute; top: 50%; left: 31%; width: 2.5px; height: 2.5px; border-radius: 9999px; background: rgb(191, 219, 254); box-shadow: rgba(191, 219, 254, 0.75) 0px 0px 7px;\" data-stitch-orig-opacity=\"0.95\"></div><div style=\"position: absolute; top: 46%; left: 35%; width: 1px; height: 1px; border-radius: 9999px; background: rgb(147, 197, 253); box-shadow: rgba(147, 197, 253, 0.6) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.85\"></div><div style=\"position: absolute; top: 55%; left: 38%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(96, 165, 250); box-shadow: rgba(96, 165, 250, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.78\"></div><div style=\"position: absolute; top: 43%; left: 42%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(147, 197, 253); box-shadow: rgba(147, 197, 253, 0.7) 0px 0px 6px;\" data-stitch-orig-opacity=\"0.9\"></div><div style=\"position: absolute; top: 51%; left: 45%; width: 1px; height: 1px; border-radius: 9999px; background: rgb(96, 165, 250); box-shadow: rgba(96, 165, 250, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.82\"></div><div style=\"position: absolute; top: 47%; left: 49%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(191, 219, 254); box-shadow: rgba(191, 219, 254, 0.75) 0px 0px 7px;\" data-stitch-orig-opacity=\"0.95\"></div><div style=\"position: absolute; top: 56%; left: 52%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(59, 130, 246); box-shadow: rgba(59, 130, 246, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.8\"></div><div style=\"position: absolute; top: 40%; left: 55%; width: 1px; height: 1px; border-radius: 9999px; background: rgb(191, 219, 254); box-shadow: rgba(191, 219, 254, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.8\"></div><div style=\"position: absolute; top: 49%; left: 58%; width: 2.5px; height: 2.5px; border-radius: 9999px; background: rgb(147, 197, 253); box-shadow: rgba(147, 197, 253, 0.7) 0px 0px 7px;\" data-stitch-orig-opacity=\"0.9\"></div><div style=\"position: absolute; top: 54%; left: 62%; width: 1px; height: 1px; border-radius: 9999px; background: rgb(96, 165, 250); box-shadow: rgba(96, 165, 250, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.82\"></div><div style=\"position: absolute; top: 44%; left: 65%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(191, 219, 254); box-shadow: rgba(191, 219, 254, 0.6) 0px 0px 5px;\" data-stitch-orig-opacity=\"0.88\"></div><div style=\"position: absolute; top: 52%; left: 69%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(96, 165, 250); box-shadow: rgba(96, 165, 250, 0.65) 0px 0px 6px;\" data-stitch-orig-opacity=\"0.85\"></div><div style=\"position: absolute; top: 46%; left: 73%; width: 1px; height: 1px; border-radius: 9999px; background: rgb(191, 219, 254); box-shadow: rgba(191, 219, 254, 0.5) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.78\"></div><div style=\"position: absolute; top: 57%; left: 76%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(147, 197, 253); box-shadow: rgba(147, 197, 253, 0.6) 0px 0px 5px;\" data-stitch-orig-opacity=\"0.85\"></div><div style=\"position: absolute; top: 43%; left: 80%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(191, 219, 254); box-shadow: rgba(191, 219, 254, 0.65) 0px 0px 6px;\" data-stitch-orig-opacity=\"0.85\"></div><div style=\"position: absolute; top: 50%; left: 84%; width: 1px; height: 1px; border-radius: 9999px; background: rgb(59, 130, 246); box-shadow: rgba(59, 130, 246, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.78\"></div><div style=\"position: absolute; top: 47%; left: 88%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(147, 197, 253); box-shadow: rgba(147, 197, 253, 0.55) 0px 0px 4px;\" data-stitch-orig-opacity=\"0.8\"></div><div style=\"position: absolute; top: 43%; left: 19%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(245, 194, 107); box-shadow: rgba(245, 194, 107, 0.8) 0px 0px 9px;\" data-stitch-orig-opacity=\"0.78\"></div><div style=\"position: absolute; top: 49%; left: 33%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(253, 230, 138); box-shadow: rgba(253, 230, 138, 0.85) 0px 0px 10px;\" data-stitch-orig-opacity=\"0.85\"></div><div style=\"position: absolute; top: 42%; left: 47%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(245, 194, 107); box-shadow: rgba(245, 194, 107, 0.78) 0px 0px 9px;\" data-stitch-orig-opacity=\"0.74\"></div><div style=\"position: absolute; top: 53%; left: 60%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(253, 230, 138); box-shadow: rgba(253, 230, 138, 0.88) 0px 0px 11px;\" data-stitch-orig-opacity=\"0.88\"></div><div style=\"position: absolute; top: 45%; left: 71%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(245, 194, 107); box-shadow: rgba(245, 194, 107, 0.78) 0px 0px 8px;\" data-stitch-orig-opacity=\"0.72\"></div><div style=\"position: absolute; top: 51%; left: 82%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(253, 230, 138); box-shadow: rgba(253, 230, 138, 0.82) 0px 0px 9px;\" data-stitch-orig-opacity=\"0.82\"></div><div style=\"position: absolute; top: 47%; left: 14%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(253, 230, 138); box-shadow: rgba(253, 230, 138, 0.8) 0px 0px 9px; animation: 4.2s ease-in-out 0.5s infinite normal none running twinkle;\" data-stitch-orig-opacity=\"0.78\"></div><div style=\"position: absolute; top: 40%; left: 25%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(245, 194, 107); box-shadow: rgba(245, 194, 107, 0.82) 0px 0px 10px; animation: 5.1s ease-in-out 1.4s infinite normal none running twinkle;\" data-stitch-orig-opacity=\"0.82\"></div><div style=\"position: absolute; top: 54%; left: 39%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(253, 230, 138); box-shadow: rgba(253, 230, 138, 0.78) 0px 0px 9px; animation: 3.8s ease-in-out 2.1s infinite normal none running twinkle;\" data-stitch-orig-opacity=\"0.74\"></div><div style=\"position: absolute; top: 46%; left: 53%; width: 2.5px; height: 2.5px; border-radius: 9999px; background: rgb(245, 194, 107); box-shadow: rgba(245, 194, 107, 0.88) 0px 0px 12px; animation: 4.7s ease-in-out 0.9s infinite normal none running twinkle;\" data-stitch-orig-opacity=\"0.86\"></div><div style=\"position: absolute; top: 41%; left: 66%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(253, 230, 138); box-shadow: rgba(253, 230, 138, 0.8) 0px 0px 9px; animation: 5.4s ease-in-out 1.7s infinite normal none running twinkle;\" data-stitch-orig-opacity=\"0.76\"></div><div style=\"position: absolute; top: 55%; left: 75%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(245, 194, 107); box-shadow: rgba(245, 194, 107, 0.82) 0px 0px 10px; animation: 4s ease-in-out 0.3s infinite normal none running twinkle;\" data-stitch-orig-opacity=\"0.8\"></div><div style=\"position: absolute; top: 44%; left: 86%; width: 1.5px; height: 1.5px; border-radius: 9999px; background: rgb(253, 230, 138); box-shadow: rgba(253, 230, 138, 0.78) 0px 0px 8px; animation: 4.9s ease-in-out 2.4s infinite normal none running twinkle;\" data-stitch-orig-opacity=\"0.72\"></div></div><div aria-hidden=\"true\" style=\"position: absolute; inset: -10%; pointer-events: none; background: radial-gradient(75% 50% at 22% 18%, rgba(99, 82, 168, 0.12) 0%, rgba(67, 56, 130, 0.09) 45%, transparent 75%), radial-gradient(65% 45% at 78% 28%, rgba(108, 86, 175, 0.1) 0%, rgba(125, 211, 252, 0.1) 42%, transparent 72%), radial-gradient(80% 50% at 50% 62%, rgba(115, 92, 178, 0.08) 0%, rgba(68, 55, 126, 0.06) 45%, transparent 78%); filter: blur(48px);\"></div><div aria-hidden=\"true\" style=\"position: absolute; top: -6%; left: 10%; right: 10%; height: 48%; pointer-events: none; background: linear-gradient(125deg, transparent 15%, rgba(99, 82, 168, 0.1) 36%, rgba(115, 92, 178, 0.08) 54%, rgba(108, 86, 175, 0.05) 70%, transparent 90%); filter: blur(54px); transform: rotate(-6deg);\"></div><div aria-hidden=\"true\" style=\"position: absolute; top: 7%; right: 14%; width: 140px; height: 140px; pointer-events: none; border-radius: 9999px; background: radial-gradient(circle, rgba(220, 230, 253, 0.24) 0%, rgba(189, 199, 220, 0.1) 45%, transparent 74%); filter: blur(20px); animation: 6.5s ease-in-out 0s infinite normal none running moonHaloBreathe65;\"></div><div aria-hidden=\"true\" style=\"position: absolute; top: 10%; right: 18%; width: 34px; height: 34px; pointer-events: none; border-radius: 9999px; box-shadow: rgba(235, 242, 255, 0.56) -8px 4px 0px 0px inset; filter: drop-shadow(rgba(220, 230, 253, 0.42) 0px 0px 16px); transform: rotate(-18deg); animation: 6.5s ease-in-out 0s infinite normal none running moonBreathe65; opacity: 0.9;\"></div><div aria-hidden=\"true\" class=\"twinkle-star\" style=\"top: 9.2%; right: 20.5%; width: 2.5px; height: 2.5px; background-color: rgb(245, 194, 107); box-shadow: rgba(245, 194, 107, 0.9) 0px 0px 8px; --twinkle-dur: 3.4s; --twinkle-delay: 0.2s;\"></div><div aria-hidden=\"true\" class=\"twinkle-star\" style=\"top: 13.4%; right: 17.6%; width: 2px; height: 2px; background-color: #e2e8f0; box-shadow: 0 0 7px rgba(226, 232, 240, 0.9); --twinkle-dur: 4.3s; --twinkle-delay: 1.1s;\"></div><div aria-hidden=\"true\" class=\"twinkle-star\" style=\"top: 10.8%; right: 15.2%; width: 2px; height: 2px; background-color: #f5c26b; box-shadow: 0 0 7px rgba(245, 194, 107, 0.85); --twinkle-dur: 5.1s; --twinkle-delay: 2.0s;\"></div>\n<div class=\"ambient-particle w-2.5 h-2.5 bg-primary/70\" style=\"top: 14%; left: 16%; --dur: 6.5s; --delay: 0s;\"></div>\n<div class=\"ambient-particle w-2 h-2 bg-tertiary/80\" style=\"top: 26%; left: 78%; --dur: 8s; --delay: 1.2s;\"></div>\n<div class=\"ambient-particle w-3.5 h-3.5 bg-secondary/55\" style=\"top: 48%; left: 10%; --dur: 7.5s; --delay: 2.1s;\"></div>\n<div class=\"ambient-particle w-2 h-2 bg-primary-container/70\" style=\"top: 62%; left: 86%; --dur: 6.8s; --delay: 0.7s;\"></div>\n<div class=\"ambient-particle w-2.5 h-2.5 bg-tertiary-fixed-dim/70\" style=\"top: 76%; left: 24%; --dur: 9s; --delay: 1.8s;\"></div>\n<div class=\"twinkle-star\" style=\"top: 12%; left: 64%; width: 3px; height: 3px; background-color: #e2e8f0; box-shadow: 0 0 10px rgba(226, 232, 240, 0.75); --twinkle-dur: 4.6s; --twinkle-delay: 1.1s;\"></div><div class=\"twinkle-star\" style=\"top: 23%; left: 90%; width: 4px; height: 4px; background-color: #f5c26b; box-shadow: 0 0 12px rgba(245, 194, 107, 0.85); --twinkle-dur: 5.2s; --twinkle-delay: 0.7s;\"></div><div class=\"twinkle-star\" style=\"top: 37%; left: 56%; width: 2px; height: 2px; background-color: #f5c26b; box-shadow: 0 0 8px rgba(245, 194, 107, 0.8); --twinkle-dur: 3.2s; --twinkle-delay: 0.4s;\"></div><div class=\"twinkle-star\" style=\"top: 53%; left: 22%; width: 4px; height: 4px; background-color: #f5c26b; box-shadow: 0 0 12px rgba(245, 194, 107, 0.8); --twinkle-dur: 5.5s; --twinkle-delay: 1.4s;\"></div><div class=\"twinkle-star\" style=\"top: 67%; left: 38%; width: 3px; height: 3px; background-color: #f5c26b; box-shadow: 0 0 10px rgba(245, 194, 107, 0.8); --twinkle-dur: 4.4s; --twinkle-delay: 2.1s;\"></div><div class=\"twinkle-star\" style=\"top: 81%; left: 14%; width: 3px; height: 3px; background-color: #e2e8f0; box-shadow: 0 0 9px rgba(226, 232, 240, 0.75); --twinkle-dur: 4.8s; --twinkle-delay: 1.6s;\"></div><div class=\"twinkle-star\" style=\"top: 90%; left: 76%; width: 2px; height: 2px; background-color: rgb(226, 232, 240); box-shadow: rgba(226, 232, 240, 0.7) 0px 0px 7px; --twinkle-dur: 3.5s; --twinkle-delay: 1.2s;\"></div><div aria-hidden=\"true\" style=\"position: absolute; top: 18%; left: -8%; width: 58%; height: 84px; border-radius: 9999px; background: radial-gradient(at 45% 55%, rgba(62, 68, 92, 0.48) 0%, rgba(28, 34, 56, 0.32) 55%, transparent 80%); box-shadow: rgba(220, 230, 253, 0.18) 0px 2px 10px inset, rgba(220, 230, 253, 0.12) 0px -1px 8px; filter: blur(28px); pointer-events: none;\" data-stitch-orig-opacity=\"0.45\"></div><div aria-hidden=\"true\" style=\"position: absolute; top: 34%; right: -10%; width: 62%; height: 96px; border-radius: 9999px; background: radial-gradient(at 55% 50%, rgba(62, 68, 92, 0.46) 0%, rgba(28, 34, 56, 0.3) 58%, transparent 82%); box-shadow: rgba(220, 230, 253, 0.2) 0px 2px 12px inset, rgba(220, 230, 253, 0.14) 0px -1px 10px; filter: blur(30px); pointer-events: none;\" data-stitch-orig-opacity=\"0.45\"></div><div aria-hidden=\"true\" style=\"position: absolute; top: 46%; left: 12%; width: 72%; height: 76px; border-radius: 9999px; background: radial-gradient(rgba(30, 36, 58, 0.5) 0%, rgba(62, 68, 92, 0.32) 52%, transparent 80%); box-shadow: rgba(220, 230, 253, 0.16) 0px 2px 10px inset, rgba(220, 230, 253, 0.1) 0px -1px 8px; filter: blur(28px); pointer-events: none;\" data-stitch-orig-opacity=\"0.45\"></div><div aria-hidden=\"true\" class=\"shooting-star\" style=\"position: absolute; top: 14%; left: 48%; width: 114px; height: 1.5px; border-radius: 9999px; background: linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(147, 197, 253) 24%, rgb(96, 165, 250) 52%, rgba(59, 130, 246, 0.55) 78%, transparent 100%); box-shadow: rgba(147, 197, 253, 0.85) 0px 0px 14px, rgba(59, 130, 246, 0.65) 0px 0px 24px; filter: drop-shadow(rgba(96, 165, 250, 0.75) 0px 0px 8px); transform: rotate(-28deg); animation: 4.5s ease-in-out 0.4s infinite normal none running shootingStar; pointer-events: none;\" data-stitch-orig-opacity=\"0\"></div><div aria-hidden=\"true\" class=\"shooting-star\" style=\"position: absolute; top: 27%; left: 26%; width: 96px; height: 1.5px; border-radius: 9999px; background: linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(253, 230, 138) 26%, rgba(245, 194, 107, 0.85) 56%, rgba(245, 194, 107, 0.35) 82%, transparent 100%); box-shadow: rgba(253, 230, 138, 0.85) 0px 0px 14px, rgba(245, 194, 107, 0.65) 0px 0px 24px; filter: drop-shadow(rgba(245, 194, 107, 0.75) 0px 0px 8px); transform: rotate(-28deg); animation: 5.5s ease-in-out 2s infinite normal none running shootingStar; pointer-events: none;\" data-stitch-orig-opacity=\"0\"></div><div aria-hidden=\"true\" class=\"shooting-star\" style=\"position: absolute; top: 36%; left: 74%; width: 87px; height: 1px; border-radius: 9999px; background: linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(147, 197, 253) 24%, rgb(96, 165, 250) 52%, rgba(59, 130, 246, 0.55) 78%, transparent 100%); box-shadow: rgba(147, 197, 253, 0.85) 0px 0px 12px, rgba(59, 130, 246, 0.65) 0px 0px 22px; filter: drop-shadow(rgba(96, 165, 250, 0.75) 0px 0px 7px); transform: rotate(-28deg); animation: 6.5s ease-in-out 3.6s infinite normal none running shootingStar; pointer-events: none;\" data-stitch-orig-opacity=\"0\"></div><div class=\"sketch_space_cluster\" aria-hidden=\"true\"><div aria-hidden=\"true\" style=\"position: absolute; bottom: -16px; left: 50%; transform: translateX(-50%); width: 256px; height: 30px; border-radius: 9999px; background: radial-gradient(rgba(4, 7, 16, 0.85) 0%, rgba(8, 13, 30, 0.55) 50%, transparent 78%); filter: blur(10px); pointer-events: none; z-index: 0;\"></div><div class=\"sketch_space_cluster_inner\" style=\"width: 240px; height: 130px; position: relative; overflow: hidden; z-index: 1;\"><div aria-hidden=\"true\" style=\"position: absolute; inset: 0px; pointer-events: none; z-index: 5;\"><div style=\"position: absolute; top: 24%; left: 22%; width: 4px; height: 4px; border-radius: 9999px; background: rgb(245, 194, 107); opacity: 0.85; box-shadow: rgba(245, 194, 107, 0.85) 0px 0px 10px 2px; animation: 5.2s ease-in-out 0s infinite normal none running floatParticle, 3.1s ease-in-out 0.2s infinite normal none running twinkle;\"></div><div style=\"position: absolute; top: 48%; left: 74%; width: 3px; height: 3px; border-radius: 9999px; background: rgb(125, 211, 252); opacity: 0.75; box-shadow: rgba(125, 211, 252, 0.8) 0px 0px 8px 2px; animation: 6.4s ease-in-out 1.1s infinite normal none running floatParticle, 3.8s ease-in-out 0.9s infinite normal none running twinkle;\"></div><div style=\"position: absolute; top: 66%; left: 32%; width: 5px; height: 5px; border-radius: 9999px; background: rgb(147, 197, 253); opacity: 0.9; box-shadow: rgba(147, 197, 253, 0.85) 0px 0px 12px 3px; animation: 7.1s ease-in-out 0.5s infinite normal none running floatParticle, 4.2s ease-in-out 1.5s infinite normal none running twinkle;\"></div><div style=\"position: absolute; top: 34%; left: 54%; width: 2.5px; height: 2.5px; border-radius: 9999px; background: rgb(245, 194, 107); opacity: 0.7; box-shadow: rgba(245, 194, 107, 0.8) 0px 0px 7px 1px; animation: 4.8s ease-in-out 1.8s infinite normal none running floatParticle, 2.9s ease-in-out 0.4s infinite normal none running twinkle;\"></div><div style=\"position: absolute; top: 72%; left: 62%; width: 3.5px; height: 3.5px; border-radius: 9999px; background: rgb(96, 165, 250); opacity: 0.8; box-shadow: rgba(96, 165, 250, 0.8) 0px 0px 9px 2px; animation: 5.9s ease-in-out 2.3s infinite normal none running floatParticle, 3.5s ease-in-out 1.2s infinite normal none running twinkle;\"></div><div style=\"position: absolute; top: 55%; left: 18%; width: 2px; height: 2px; border-radius: 9999px; background: rgb(125, 211, 252); opacity: 0.65; box-shadow: rgba(125, 211, 252, 0.75) 0px 0px 6px 1px; animation: 6.8s ease-in-out 0.8s infinite normal none running floatParticle, 4.5s ease-in-out 2.1s infinite normal none running twinkle;\"></div><div style=\"position: absolute; top: 28%; left: 80%; width: 3px; height: 3px; border-radius: 9999px; background: rgb(245, 194, 107); opacity: 0.75; box-shadow: rgba(245, 194, 107, 0.8) 0px 0px 8px 2px; animation: 5.5s ease-in-out 1.4s infinite normal none running floatParticle, 3.3s ease-in-out 0.7s infinite normal none running twinkle;\"></div><div style=\"position: absolute; top: 42%; left: 42%; width: 4px; height: 4px; border-radius: 9999px; background: rgb(147, 197, 253); opacity: 0.6; box-shadow: rgba(147, 197, 253, 0.75) 0px 0px 11px 2px; animation: 7.6s ease-in-out 2.7s infinite normal none running floatParticle, 4s ease-in-out 1.9s infinite normal none running twinkle;\"></div></div></div><div aria-hidden=\"true\" style=\"position: absolute; inset: -24px -52px -18px; pointer-events: none; z-index: 6;\"><div style=\"position: absolute; top: 22%; left: 10%; width: 2.5px; height: 2.5px; border-radius: 9999px; background: #f5c26b; box-shadow: 0 0 8px rgba(245, 194, 107, 0.9); animation: twinkle 3.3s ease-in-out 0.1s infinite, floatParticle 6.2s ease-in-out 0.3s infinite;\"></div><div style=\"position: absolute; top: 38%; left: 4%; width: 2px; height: 2px; border-radius: 9999px; background: #e2e8f0; box-shadow: 0 0 7px rgba(226, 232, 240, 0.85); animation: twinkle 4.1s ease-in-out 0.9s infinite, floatParticle 7.0s ease-in-out 1.1s infinite;\"></div><div style=\"position: absolute; top: 64%; left: 7%; width: 3px; height: 3px; border-radius: 9999px; background: #7dd3fc; box-shadow: 0 0 9px rgba(125, 211, 252, 0.85); animation: twinkle 3.7s ease-in-out 1.5s infinite, floatParticle 6.5s ease-in-out 0.4s infinite;\"></div><div style=\"position: absolute; bottom: 8%; left: 16%; width: 2px; height: 2px; border-radius: 9999px; background: #f5c26b; box-shadow: 0 0 7px rgba(245, 194, 107, 0.85); animation: twinkle 3.5s ease-in-out 0.6s infinite, floatParticle 5.8s ease-in-out 1.8s infinite;\"></div><div style=\"position: absolute; top: 18%; right: 12%; width: 2px; height: 2px; border-radius: 9999px; background: #7dd3fc; box-shadow: 0 0 7px rgba(125, 211, 252, 0.85); animation: twinkle 4.3s ease-in-out 0.4s infinite, floatParticle 6.8s ease-in-out 0.7s infinite;\"></div><div style=\"position: absolute; top: 44%; right: 5%; width: 3px; height: 3px; border-radius: 9999px; background: #f5c26b; box-shadow: 0 0 9px rgba(245, 194, 107, 0.9); animation: twinkle 3.2s ease-in-out 1.2s infinite, floatParticle 6.0s ease-in-out 1.4s infinite;\"></div><div style=\"position: absolute; top: 70%; right: 8%; width: 2.5px; height: 2.5px; border-radius: 9999px; background: #e2e8f0; box-shadow: 0 0 8px rgba(226, 232, 240, 0.85); animation: twinkle 3.9s ease-in-out 0.8s infinite, floatParticle 7.2s ease-in-out 0.2s infinite;\"></div><div style=\"position: absolute; bottom: 6%; right: 18%; width: 2px; height: 2px; border-radius: 9999px; background: #7dd3fc; box-shadow: 0 0 7px rgba(125, 211, 252, 0.8); animation: twinkle 4.5s ease-in-out 1.7s infinite, floatParticle 6.4s ease-in-out 1.0s infinite;\"></div><div style=\"position: absolute; top: 8%; left: 26%; width: 2px; height: 2px; border-radius: 9999px; background: #e2e8f0; box-shadow: 0 0 6px rgba(226, 232, 240, 0.8); animation: twinkle 3.6s ease-in-out 2.0s infinite;\"></div><div style=\"position: absolute; top: 10%; right: 26%; width: 2.5px; height: 2.5px; border-radius: 9999px; background: #f5c26b; box-shadow: 0 0 8px rgba(245, 194, 107, 0.85); animation: twinkle 3.4s ease-in-out 1.3s infinite;\"></div></div></div>";
  let has_built_space = false;
  // 시험용 기쁨 캐릭터 크기(px)와 기본 이미지 경로입니다.
  // 물방울 안 캐릭터 한 변 길이(px)입니다. 비눗방울도 이 크기에 맞춥니다.
  const FLOAT_JOY_SIZE_PX = 40;
  const FLOAT_JOY_SRC = "images/faces/joy/open_laugh.jpg";
  // 화면 가장자리·하단 별빛 무리를 피해 떠다니는 범위입니다(%).
  const FLOAT_JOY_TOP_MIN = 12;
  const FLOAT_JOY_TOP_MAX = 62;
  const FLOAT_JOY_LEFT_MIN = 10;
  const FLOAT_JOY_LEFT_MAX = 86;
  // 목표에 이만큼(%) 가까워지면 다음 목표를 고릅니다. 속도는 유지해 끊김이 없습니다.
  const FLOAT_JOY_RETARGET_DIST = 6;
  // 목표를 바꿀 때 너무 가까운 곳은 피합니다(%).
  const FLOAT_JOY_MIN_TARGET_GAP = 18;
  // 목표 쪽으로 살살 끌어당기는 힘, 공기 저항, 최고 속도(% / ms)입니다.
  const FLOAT_JOY_STEER = 0.000018;
  const FLOAT_JOY_FRICTION = 0.965;
  const FLOAT_JOY_MAX_SPEED = 0.009;
  // 유성(혜성)과 만났을 때 포즈를 바꾸고, 같은 유성에 매 프레임 반응하지 않도록 식히는 시간입니다.
  const FLOAT_JOY_HIT_PADDING_PX = 10;
  const FLOAT_JOY_POSE_COOLDOWN_MS = 2600;
  // 포즈가 바뀔 때 두 그림을 겹쳐 페이드하는 시간입니다.
  const FLOAT_JOY_POSE_FADE_MS = 750;
  const FLOAT_JOY_STAR_VISIBLE_OPACITY = 0.18;
  // 빛 반사 페이드(나타나고 사라지는) 시간과, 켜짐/꺼짐 유지 시간(ms)입니다.
  const FLOAT_JOY_SHINE_FADE_MS = 1600;
  const FLOAT_JOY_SHINE_ON_MIN_MS = 2200;
  const FLOAT_JOY_SHINE_ON_MAX_MS = 4200;
  const FLOAT_JOY_SHINE_OFF_MIN_MS = 2800;
  const FLOAT_JOY_SHINE_OFF_MAX_MS = 8000;
  let float_joy_raf_id = 0;
  let float_joy_last_time = 0;
  let float_joy_pos = { top: 40, left: 55 };
  let float_joy_vel = { top: 0, left: 0 };
  let float_joy_target = { top: 40, left: 55 };
  let float_joy_pose_srcs = null;
  let float_joy_pose_ready_at = 0;
  let float_joy_hit_star = null;
  let float_joy_shine_timer_id = 0;
  let float_joy_current_pose_src = FLOAT_JOY_SRC;
  // 보이는 레이어 인덱스(0/1). 전환 때마다 서로 바꿉니다.
  let float_joy_visible_layer = 0;
  let float_joy_is_pose_fading = false;
  // 원본 JPG → 배경을 지운 data URL 캐시입니다. 버전을 바꾸면 예전(다리 잘림) 캐시를 버립니다.
  const FLOAT_JOY_POSE_CACHE_VERSION = "legfix2";
  const float_joy_pose_transparent_cache = {};
  let shooting_star_nodes = [];
  // 비눗방울 테두리: 가는 구간 1~2개가 원을 따라 이동하고, 양끝은 4단 테이퍼로 잇습니다.
  const RIM_RADIUS = 23;
  const RIM_CIRC = 2 * Math.PI * RIM_RADIUS;
  // 기본·가는 두께(직전 대비 50%로 더 가늘어짐).
  const RIM_THICK_PX = 0.645;
  const RIM_THIN_PX = 0.345;
  // 두꺼움 → 가늠으로 이어지는 중간 두께 4단계입니다.
  const RIM_TAPER_PX = [0.585, 0.525, 0.465, 0.405];
  const RIM_TAPER_KEYS = ["a", "b", "c", "d"];
  // 구간 한쪽마다 쓰는 길이 비율(합 0.32). 가운데는 가장 가는 구간입니다.
  const RIM_EDGE_FRACS = [0.09, 0.08, 0.08, 0.07];
  const RIM_LEN_MIN = 12;
  const RIM_LEN_MAX = 34;
  const RIM_SPEED_MIN = 0.018;
  const RIM_SPEED_MAX = 0.032;
  // 두 구간 사이에는 이만큼의 두꺼운 선이 남도록 띄웁니다.
  const RIM_MIN_GAP_BETWEEN = 22;
  // 길이 변화가 급하지 않도록, 목표에 천천히 따라갑니다.
  const RIM_LEN_FOLLOW = 0.00105;
  let rim_base_el = null;
  // 구간별 DOM: out 4개 + travel + in 4개
  let rim_zone_kits = [];
  // 구간별 상태: 시작 위치·길이(스프링)·다음 길이 갱신 시각
  let rim_zones = [];
  let rim_active_count = 1;
  let rim_dir = 1;
  let rim_speed = 0.024;
  let rim_next_dir_at = 0;
  let rim_next_count_at = 0;

  /**
   * min~max 사이의 난수를 만듭니다. 위치가 한곳에만 몰리지 않게 합니다.
   */
  function random_between(min_value, max_value) {
    return min_value + Math.random() * (max_value - min_value);
  }

  /**
   * 움직임 줄이기 설정을 켠 사용자인지 확인합니다.
   */
  function has_reduced_motion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /**
   * 두 점 사이 거리(%)를 계산합니다.
   */
  function float_joy_distance(a, b) {
    const dx = a.left - b.left;
    const dy = a.top - b.top;
    return Math.sqrt(dx * dx + dy * dy);
  }

  /**
   * 우주 안 안전한 범위에서 다음 목표 좌표(%)를 뽑습니다.
   * from_spot이 있으면 너무 가까운 점은 다시 뽑아, 방향이 갑자기 꺾이지 않게 합니다.
   */
  function pick_random_float_spot(from_spot) {
    let next_spot = {
      top: random_between(FLOAT_JOY_TOP_MIN, FLOAT_JOY_TOP_MAX),
      left: random_between(FLOAT_JOY_LEFT_MIN, FLOAT_JOY_LEFT_MAX),
    };
    if (!from_spot) {
      return next_spot;
    }
    let try_count = 0;
    while (float_joy_distance(from_spot, next_spot) < FLOAT_JOY_MIN_TARGET_GAP && try_count < 8) {
      next_spot = {
        top: random_between(FLOAT_JOY_TOP_MIN, FLOAT_JOY_TOP_MAX),
        left: random_between(FLOAT_JOY_LEFT_MIN, FLOAT_JOY_LEFT_MAX),
      };
      try_count += 1;
    }
    return next_spot;
  }

  /**
   * 기쁨 캐릭터 포즈 이미지 주소 목록을 만듭니다. 아우라와 같은 덱을 씁니다.
   */
  function get_float_joy_pose_srcs() {
    if (float_joy_pose_srcs) {
      return float_joy_pose_srcs;
    }
    try {
      const folder = root.FACE_FOLDER || "images/faces/";
      const joy_list = root.FACE_VIGNETTES && root.FACE_VIGNETTES.joy;
      if (Array.isArray(joy_list) && joy_list.length) {
        float_joy_pose_srcs = joy_list
          .map(function to_src(item) {
            return item && item.file ? folder + item.file : "";
          })
          .filter(Boolean);
      }
    } catch (error) {
      console.error("기쁨 포즈 목록을 읽지 못했습니다. 기본 이미지 하나만 씁니다.", error);
    }
    if (!float_joy_pose_srcs || !float_joy_pose_srcs.length) {
      float_joy_pose_srcs = [FLOAT_JOY_SRC];
    }
    return float_joy_pose_srcs;
  }

  /**
   * 두 사각형이 살짝 여유(padding)를 두고 겹치는지 확인합니다.
   */
  function do_rects_overlap(a, b, padding_px) {
    const pad = padding_px || 0;
    return !(
      a.right + pad < b.left ||
      a.left - pad > b.right ||
      a.bottom + pad < b.top ||
      a.top - pad > b.bottom
    );
  }

  /**
   * 지금 화면에 보이는 유성인지 확인합니다. 안 보일 때는 만나지 않은 것으로 봅니다.
   */
  function is_shooting_star_visible(star) {
    try {
      const opacity = parseFloat(window.getComputedStyle(star).opacity || "0");
      return opacity >= FLOAT_JOY_STAR_VISIBLE_OPACITY;
    } catch (error) {
      return false;
    }
  }

  /**
   * 절대/상대 경로를 images/faces/... 형태로 맞춰, 같은 포즈인지 비교하기 쉽게 합니다.
   */
  function normalize_pose_src(src) {
    if (!src) {
      return "";
    }
    const marker = "images/faces/";
    const marker_index = src.indexOf(marker);
    return marker_index === -1 ? src : src.slice(marker_index);
  }

  /**
   * 픽셀이 아우라 배경(어두운 밤하늘·보라 기운·가장자리 반짝이)처럼 보이는지 확인합니다.
   */
  /**
   * 캐릭터 몸·팔·다리(노랑) 또는 볼(분홍) 픽셀인지 확인합니다.
   * 다리는 몸보다 살짝 어두울 수 있어 기준을 조금 넉넉히 둡니다.
   */
  function is_float_joy_character_pixel(r, g, b) {
    // 발·다리 끝은 그림자 때문에 더 어두울 수 있어 기준을 넉넉히 둡니다.
    const is_yellow_body = r > 110 && g > 75 && r + g > b * 1.35 && r + 12 >= b;
    const is_pink_blush = r > 150 && g > 80 && b > 80 && r > g + 10;
    return is_yellow_body || is_pink_blush;
  }

  function is_float_joy_background_pixel(r, g, b) {
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (is_float_joy_character_pixel(r, g, b)) {
      return false;
    }
    // 어두운 배경, 남색·보라 기운, 가장자리의 차가운 반짝이입니다.
    if (luma < 58) {
      return true;
    }
    if (b >= r + 6 && b >= g + 4 && luma < 130) {
      return true;
    }
    if (luma > 165 && Math.abs(r - g) < 30 && Math.abs(g - b) < 40) {
      return true;
    }
    return false;
  }

  /**
   * JPG 가장자리부터 배경을 지워 투명 PNG data URL을 만듭니다.
   * 눈·입처럼 캐릭터 안의 어두운 부분은 남겨 둡니다.
   */
  function make_pose_background_transparent(original_src, on_done) {
    const pose_path = normalize_pose_src(original_src) || original_src;
    const cache_key = FLOAT_JOY_POSE_CACHE_VERSION + "|" + pose_path;
    if (float_joy_pose_transparent_cache[cache_key]) {
      on_done(float_joy_pose_transparent_cache[cache_key]);
      return;
    }
    const loader = new Image();
    loader.onload = function on_pose_image_loaded() {
      try {
        const width = loader.naturalWidth || loader.width;
        const height = loader.naturalHeight || loader.height;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          on_done(original_src);
          return;
        }
        ctx.drawImage(loader, 0, 0);
        const image_data = ctx.getImageData(0, 0, width, height);
        const pixels = image_data.data;
        const pixel_count = width * height;
        const is_cleared = new Uint8Array(pixel_count);
        const queue = [];

        function try_enqueue(x, y) {
          if (x < 0 || y < 0 || x >= width || y >= height) {
            return;
          }
          const index = y * width + x;
          if (is_cleared[index]) {
            return;
          }
          const offset = index * 4;
          if (!is_float_joy_background_pixel(pixels[offset], pixels[offset + 1], pixels[offset + 2])) {
            return;
          }
          is_cleared[index] = 1;
          queue.push(index);
        }

        // 네 모서리와 가장자리부터 배경을 퍼뜨려 지웁니다.
        for (let x = 0; x < width; x += 1) {
          try_enqueue(x, 0);
          try_enqueue(x, height - 1);
        }
        for (let y = 0; y < height; y += 1) {
          try_enqueue(0, y);
          try_enqueue(width - 1, y);
        }

        let head = 0;
        while (head < queue.length) {
          const index = queue[head];
          head += 1;
          const x = index % width;
          const y = (index - x) / width;
          const offset = index * 4;
          pixels[offset + 3] = 0;
          try_enqueue(x - 1, y);
          try_enqueue(x + 1, y);
          try_enqueue(x, y - 1);
          try_enqueue(x, y + 1);
        }

        /**
         * 캐릭터(노랑·분홍) 옆에 붙어 있는 어두운 점인지 확인합니다. 눈·입 디테일을 지키기 위함입니다.
         */
        function has_character_neighbor(x, y) {
          for (let dy = -2; dy <= 2; dy += 1) {
            for (let dx = -2; dx <= 2; dx += 1) {
              const nx = x + dx;
              const ny = y + dy;
              if (nx < 0 || ny < 0 || nx >= width || ny >= height) {
                continue;
              }
              const n_offset = (ny * width + nx) * 4;
              if (pixels[n_offset + 3] === 0) {
                continue;
              }
              if (is_float_joy_character_pixel(pixels[n_offset], pixels[n_offset + 1], pixels[n_offset + 2])) {
                return true;
              }
            }
          }
          return false;
        }

        // 가장자리와 안 이어진 반짝이·보라 기운 조각을 한 번 더 지웁니다.
        for (let y = 0; y < height; y += 1) {
          for (let x = 0; x < width; x += 1) {
            const offset = (y * width + x) * 4;
            if (pixels[offset + 3] === 0) {
              continue;
            }
            const r = pixels[offset];
            const g = pixels[offset + 1];
            const b = pixels[offset + 2];
            const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
            if (is_float_joy_character_pixel(r, g, b)) {
              continue;
            }
            // 캐릭터에 붙은 눈·입·발 그림자는 남깁니다.
            if (has_character_neighbor(x, y)) {
              continue;
            }
            if (is_float_joy_background_pixel(r, g, b) || luma < 95) {
              pixels[offset + 3] = 0;
            }
          }
        }

        // 아주 작은 별·반짝이만 지웁니다. 다리처럼 떨어진 큰 조각은 남깁니다.
        remove_tiny_sparkle_blobs(pixels, width, height);
        ctx.putImageData(image_data, 0, 0);

        // 투명 여백을 잘라 캐릭터(다리 포함)가 작은 화면에서도 더 크게 보이게 합니다.
        const cropped = crop_transparent_pose_canvas(canvas, 6);
        const transparent_src = (cropped || canvas).toDataURL("image/png");
        float_joy_pose_transparent_cache[cache_key] = transparent_src;
        on_done(transparent_src);
      } catch (error) {
        console.error("캐릭터 배경을 지우지 못했습니다. 원본 그림을 그대로 씁니다.", error);
        on_done(original_src);
      }
    };
    loader.onerror = function on_pose_image_error() {
      console.error("캐릭터 그림을 불러오지 못했습니다. 원본 경로를 그대로 씁니다.");
      on_done(original_src);
    };
    loader.src = original_src;
  }

  /**
   * 투명 픽셀 여백을 잘라, 캐릭터가 표시 칸을 더 꽉 채우게 합니다.
   * 폰처럼 작은 화면에서 다리가 점처럼 작아지는 것을 줄입니다.
   */
  function crop_transparent_pose_canvas(source_canvas, pad_px) {
    try {
      const width = source_canvas.width;
      const height = source_canvas.height;
      const ctx = source_canvas.getContext("2d");
      if (!ctx || width < 2 || height < 2) {
        return null;
      }
      const pixels = ctx.getImageData(0, 0, width, height).data;
      let min_x = width;
      let min_y = height;
      let max_x = -1;
      let max_y = -1;
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          if (pixels[(y * width + x) * 4 + 3] < 8) {
            continue;
          }
          if (x < min_x) {
            min_x = x;
          }
          if (y < min_y) {
            min_y = y;
          }
          if (x > max_x) {
            max_x = x;
          }
          if (y > max_y) {
            max_y = y;
          }
        }
      }
      if (max_x < min_x || max_y < min_y) {
        return null;
      }
      const pad = Math.max(0, pad_px || 0);
      const crop_x = Math.max(0, min_x - pad);
      const crop_y = Math.max(0, min_y - pad);
      const crop_w = Math.min(width - crop_x, max_x - min_x + 1 + pad * 2);
      const crop_h = Math.min(height - crop_y, max_y - min_y + 1 + pad * 2);
      if (crop_w < 4 || crop_h < 4) {
        return null;
      }
      // 정사각에 가깝게 맞춰, contain 시 위아래로 다리가 밀리지 않게 합니다.
      const side = Math.max(crop_w, crop_h);
      const out = document.createElement("canvas");
      out.width = side;
      out.height = side;
      const out_ctx = out.getContext("2d");
      if (!out_ctx) {
        return null;
      }
      const draw_x = Math.floor((side - crop_w) / 2);
      const draw_y = Math.floor((side - crop_h) / 2);
      out_ctx.clearRect(0, 0, side, side);
      out_ctx.drawImage(source_canvas, crop_x, crop_y, crop_w, crop_h, draw_x, draw_y, crop_w, crop_h);
      return out;
    } catch (error) {
      console.error("캐릭터 여백을 자르지 못했습니다. 원본 투명 그림을 씁니다.", error);
      return null;
    }
  }

  /**
   * 아주 작은 덩어리(별·반짝이)만 지웁니다.
   * 다리·발처럼 몸과 살짝 떨어진 큰 조각은 남깁니다.
   */
  function remove_tiny_sparkle_blobs(pixels, width, height) {
    const pixel_count = width * height;
    // 이미지 크기에 비례한 최소 크기. 이보다 작으면 별로 보고 지웁니다.
    const min_keep = Math.max(60, Math.floor(pixel_count * 0.0012));
    const visited = new Uint8Array(pixel_count);

    for (let start = 0; start < pixel_count; start += 1) {
      if (visited[start] || pixels[start * 4 + 3] === 0) {
        continue;
      }
      const cells = [];
      const queue = [start];
      visited[start] = 1;
      let head = 0;
      while (head < queue.length) {
        const index = queue[head];
        head += 1;
        cells.push(index);
        const x = index % width;
        const y = (index - x) / width;
        // 대각선까지 이어 다리·발목의 얇은 연결을 지킵니다.
        for (let dy = -1; dy <= 1; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (dx === 0 && dy === 0) {
              continue;
            }
            const nx = x + dx;
            const ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= width || ny >= height) {
              continue;
            }
            const next = ny * width + nx;
            if (visited[next] || pixels[next * 4 + 3] === 0) {
              continue;
            }
            visited[next] = 1;
            queue.push(next);
          }
        }
      }
      if (cells.length >= min_keep) {
        continue;
      }
      for (let i = 0; i < cells.length; i += 1) {
        pixels[cells[i] * 4 + 3] = 0;
      }
    }
  }

  /**
   * 캐릭터 페이드용 두 장의 img를 가져옵니다.
   */
  function get_float_joy_layers() {
    return [
      document.getElementById("sketch_float_joy"),
      document.getElementById("sketch_float_joy_b"),
    ];
  }

  /**
   * 포즈를 적용합니다. 배경을 지운 뒤, 필요할 때 부드럽게 교차 페이드합니다.
   */
  function apply_float_joy_pose(original_src, options) {
    const pose_options = options || {};
    const is_instant = Boolean(pose_options.is_instant);
    const pose_src = normalize_pose_src(original_src) || original_src || FLOAT_JOY_SRC;
    float_joy_current_pose_src = pose_src;
    make_pose_background_transparent(pose_src, function on_transparent_ready(transparent_src) {
      // 기다리는 동안 다른 포즈로 바뀌었으면 무시합니다.
      if (float_joy_current_pose_src !== pose_src) {
        return;
      }
      const layers = get_float_joy_layers();
      const shown = layers[float_joy_visible_layer];
      const hidden = layers[1 - float_joy_visible_layer];
      if (!shown || !hidden) {
        return;
      }

      // 첫 배치이거나 움직임 줄이기면 바로 바꿉니다.
      if (is_instant || has_reduced_motion() || !shown.getAttribute("src")) {
        shown.setAttribute("src", transparent_src);
        shown.classList.add("is_pose_visible");
        hidden.classList.remove("is_pose_visible");
        hidden.removeAttribute("src");
        float_joy_is_pose_fading = false;
        return;
      }

      // 새 포즈를 숨은 장에 올린 뒤, 투명도를 바꿔 겹쳐 보이게 합니다.
      float_joy_is_pose_fading = true;
      hidden.setAttribute("src", transparent_src);
      void hidden.offsetWidth;
      hidden.classList.add("is_pose_visible");
      shown.classList.remove("is_pose_visible");
      float_joy_visible_layer = 1 - float_joy_visible_layer;
      window.setTimeout(function on_pose_fade_done() {
        float_joy_is_pose_fading = false;
        const old_layer = layers[1 - float_joy_visible_layer];
        if (old_layer && !old_layer.classList.contains("is_pose_visible")) {
          old_layer.removeAttribute("src");
        }
      }, FLOAT_JOY_POSE_FADE_MS);
    });
  }

  /**
   * 지금과 다른 기쁨 포즈 주소를 고릅니다.
   */
  function pick_other_float_joy_pose(current_src) {
    const poses = get_float_joy_pose_srcs();
    const current = normalize_pose_src(current_src);
    const other_poses = poses.filter(function is_other_pose(pose_src) {
      return normalize_pose_src(pose_src) !== current;
    });
    if (!other_poses.length) {
      return poses[0] || FLOAT_JOY_SRC;
    }
    return other_poses[Math.floor(Math.random() * other_poses.length)];
  }

  /**
   * 유성과 만나면 다른 포즈로 바꿉니다. 같은 유성에 붙어 있는 동안은 한 번만 바꿉니다.
   */
  function maybe_change_pose_on_meteor_hit(hit_target, now_ms) {
    try {
      if (!shooting_star_nodes.length || float_joy_is_pose_fading) {
        return;
      }
      const joy_rect = hit_target.getBoundingClientRect();
      let hit_star = null;
      for (let i = 0; i < shooting_star_nodes.length; i += 1) {
        const star = shooting_star_nodes[i];
        if (!is_shooting_star_visible(star)) {
          continue;
        }
        const star_rect = star.getBoundingClientRect();
        if (star_rect.width < 1 && star_rect.height < 1) {
          continue;
        }
        if (do_rects_overlap(joy_rect, star_rect, FLOAT_JOY_HIT_PADDING_PX)) {
          hit_star = star;
          break;
        }
      }
      if (!hit_star) {
        float_joy_hit_star = null;
        return;
      }
      // 같은 유성과 계속 겹쳐 있으면 포즈를 또 바꾸지 않습니다.
      if (hit_star === float_joy_hit_star) {
        return;
      }
      if (now_ms < float_joy_pose_ready_at) {
        return;
      }
      float_joy_hit_star = hit_star;
      const next_src = pick_other_float_joy_pose(float_joy_current_pose_src);
      apply_float_joy_pose(next_src, { is_instant: false });
      float_joy_pose_ready_at = now_ms + FLOAT_JOY_POSE_COOLDOWN_MS;
    } catch (error) {
      console.error("유성 만남 포즈 변경에 실패했습니다. 현재 포즈를 유지합니다.", error);
    }
  }

  /**
   * 우주 배경 컨테이너에 은하수, 초승달, 별, 입자, 별똥별, 하단 별빛 무리를 한 번만 넣습니다.
   */
  function build_space_background() {
    try {
      if (has_built_space) {
        return;
      }
      const container = document.getElementById("sketch_space_bg");
      if (!container) {
        return;
      }
      container.innerHTML = SPACE_MARKUP;
      shooting_star_nodes = Array.prototype.slice.call(
        container.querySelectorAll(".shooting-star")
      );
      has_built_space = true;
      place_float_joy();
    } catch (error) {
      console.error("스케치 우주 배경을 만들지 못했습니다. 기본 밤하늘 배경으로 보여 줍니다.", error);
    }
  }

  /**
   * 원 둘레 위의 위치를 0 ~ 둘레 안으로 맞춥니다.
   */
  function normalize_rim_along(value) {
    let along = value % RIM_CIRC;
    if (along < 0) {
      along += RIM_CIRC;
    }
    return along;
  }

  /**
   * 가는 구간 하나의 초기 상태를 만듭니다.
   */
  function create_rim_zone_state(start_along) {
    const start_len = random_between(RIM_LEN_MIN, RIM_LEN_MAX);
    return {
      start: normalize_rim_along(start_along),
      len: start_len,
      len_target: start_len,
      len_velocity: 0,
      next_len_at: 0,
    };
  }

  /**
   * 구간 그룹 DOM에서 out/travel/in 원을 모아 둡니다.
   */
  function bind_rim_zone_kit(zone_root) {
    const out_els = RIM_TAPER_KEYS.map(function (key) {
      return zone_root.querySelector(".rim_taper_out_" + key);
    });
    const in_els = RIM_TAPER_KEYS.map(function (key) {
      return zone_root.querySelector(".rim_taper_in_" + key);
    });
    return {
      out_els: out_els,
      travel_el: zone_root.querySelector(".rim_travel"),
      in_els: in_els,
    };
  }

  /**
   * 비눗방울 테두리 DOM을 한 번 찾아 둡니다.
   */
  function bind_rim_elements() {
    const rim_root = document.querySelector(".sketch_float_joy_rim");
    if (!rim_root) {
      rim_base_el = null;
      rim_zone_kits = [];
      return;
    }
    rim_base_el = rim_root.querySelector(".rim_base");
    const zone_roots = rim_root.querySelectorAll(".rim_zone");
    rim_zone_kits = [];
    for (let i = 0; i < zone_roots.length; i += 1) {
      rim_zone_kits.push(bind_rim_zone_kit(zone_roots[i]));
    }
  }

  /**
   * 원호 한 조각을 절대 위치 기준으로 dash로 그립니다.
   */
  function paint_rim_arc(el, abs_start, arc_len, stroke_px) {
    if (!el || arc_len <= 0.05) {
      if (el) {
        el.setAttribute("stroke-dasharray", "0 " + RIM_CIRC);
      }
      return;
    }
    const safe_len = Math.min(arc_len, RIM_CIRC - 0.5);
    const gap = Math.max(0.5, RIM_CIRC - safe_len);
    el.setAttribute("stroke-width", String(stroke_px));
    el.setAttribute("stroke-dasharray", safe_len + " " + gap);
    el.setAttribute("stroke-dashoffset", String(-normalize_rim_along(abs_start)));
  }

  /**
   * 구간 키트 전체를 숨깁니다(비활성 두 번째 구간용).
   */
  function clear_rim_zone_kit(kit) {
    if (!kit) {
      return;
    }
    paint_rim_arc(kit.travel_el, 0, 0, RIM_THIN_PX);
    for (let i = 0; i < kit.out_els.length; i += 1) {
      paint_rim_arc(kit.out_els[i], 0, 0, RIM_TAPER_PX[i]);
      paint_rim_arc(kit.in_els[i], 0, 0, RIM_TAPER_PX[i]);
    }
  }

  /**
   * 가는 구간 하나에 4단 테이퍼와 가장 가는 중심을 그립니다.
   */
  function paint_rim_zone(zone, kit) {
    if (!zone || !kit) {
      return;
    }
    const zone_len = Math.max(RIM_LEN_MIN, Math.min(RIM_LEN_MAX, zone.len));
    let edge_total = 0;
    const edge_lens = [];
    for (let i = 0; i < RIM_EDGE_FRACS.length; i += 1) {
      const edge_len = zone_len * RIM_EDGE_FRACS[i];
      edge_lens.push(edge_len);
      edge_total += edge_len;
    }
    const core_len = Math.max(1.5, zone_len - 2 * edge_total);
    let along = zone.start;

    // 두꺼움 → 가늠으로 내려가는 4단계
    for (let i = 0; i < edge_lens.length; i += 1) {
      paint_rim_arc(kit.out_els[i], along, edge_lens[i], RIM_TAPER_PX[i]);
      along += edge_lens[i];
    }
    paint_rim_arc(kit.travel_el, along, core_len, RIM_THIN_PX);
    along += core_len;
    // 가늠 → 두꺼움으로 올라가는 4단계(역순)
    for (let i = edge_lens.length - 1; i >= 0; i -= 1) {
      paint_rim_arc(kit.in_els[i], along, edge_lens[i], RIM_TAPER_PX[i]);
      along += edge_lens[i];
    }
  }

  /**
   * 활성 구간 위치에 맞춰 기본(두꺼운) 테두리에 틈을 냅니다.
   */
  function paint_rim_base_gaps(active_zones) {
    if (!rim_base_el || !active_zones.length) {
      return;
    }
    const sorted = active_zones
      .map(function (zone) {
        return {
          start: normalize_rim_along(zone.start),
          len: Math.max(RIM_LEN_MIN, Math.min(RIM_LEN_MAX, zone.len)),
        };
      })
      .sort(function (a, b) {
        return a.start - b.start;
      });

    const dash_parts = [];
    for (let i = 0; i < sorted.length; i += 1) {
      const zone = sorted[i];
      const prev = sorted[(i - 1 + sorted.length) % sorted.length];
      const prev_end = prev.start + prev.len;
      let thick_len = zone.start - prev_end;
      if (thick_len < 0) {
        thick_len += RIM_CIRC;
      }
      dash_parts.push(Math.max(0.5, thick_len), Math.max(0.5, zone.len));
    }

    // 패턴은 '두꺼운 선 → 틈' 순이라, 첫 두꺼운 선의 시작점에 dashoffset을 맞춥니다.
    const first_thick = dash_parts[0];
    const pattern_start = sorted[0].start - first_thick;
    rim_base_el.setAttribute("stroke-width", String(RIM_THICK_PX));
    rim_base_el.setAttribute("stroke-dasharray", dash_parts.join(" "));
    rim_base_el.setAttribute("stroke-dashoffset", String(-normalize_rim_along(pattern_start)));
  }

  /**
   * 구간 길이가 서로 겹치지 않도록 최댓값을 낮춥니다.
   */
  function get_rim_len_cap_for_count(zone_count) {
    if (zone_count <= 1) {
      return RIM_LEN_MAX;
    }
    const shared_max = (RIM_CIRC - zone_count * RIM_MIN_GAP_BETWEEN) / zone_count;
    return Math.max(RIM_LEN_MIN, Math.min(RIM_LEN_MAX, shared_max));
  }

  /**
   * 구간 길이 스프링을 한 프레임 갱신합니다.
   */
  function tick_rim_zone_length(zone, dt_ms, now_ms, len_cap) {
    if (now_ms >= zone.next_len_at) {
      zone.len_target = random_between(RIM_LEN_MIN, len_cap);
      zone.next_len_at = now_ms + random_between(1400, 3200);
    }
    const len_error = zone.len_target - zone.len;
    zone.len_velocity += len_error * 0.00045 * dt_ms;
    zone.len_velocity *= Math.pow(0.92, dt_ms / 16.67);
    zone.len += zone.len_velocity * dt_ms + len_error * RIM_LEN_FOLLOW * dt_ms;
    zone.len = Math.max(RIM_LEN_MIN, Math.min(len_cap, zone.len));
    if (zone.len_target > len_cap) {
      zone.len_target = len_cap;
    }
  }

  /**
   * 가는 구간 개수(1 또는 2)를 새로 고릅니다.
   */
  function roll_rim_zone_count(now_ms) {
    const next_count = Math.random() < 0.5 ? 1 : 2;
    if (next_count === 2 && rim_zones.length >= 2) {
      // 두 번째는 첫 구간 반대편 근처에 두어 겹침을 피합니다.
      const opposite = normalize_rim_along(rim_zones[0].start + RIM_CIRC * 0.5);
      rim_zones[1] = create_rim_zone_state(opposite);
      rim_zones[1].next_len_at = now_ms + random_between(400, 1200);
    }
    rim_active_count = next_count;
    rim_next_count_at = now_ms + random_between(6000, 14000);
  }

  /**
   * 가는 구간 길이를 부드럽게 늘였다 줄이고, 1~2개가 테두리를 따라 돌게 합니다.
   */
  function tick_rim_thickness_point(dt_ms, now_ms) {
    try {
      if (!rim_base_el || !rim_zone_kits.length || !rim_zones.length || has_reduced_motion()) {
        return;
      }
      if (now_ms >= rim_next_dir_at) {
        rim_dir = Math.random() < 0.5 ? 1 : -1;
        rim_speed = random_between(RIM_SPEED_MIN, RIM_SPEED_MAX);
        rim_next_dir_at = now_ms + random_between(5000, 12000);
      }
      if (now_ms >= rim_next_count_at) {
        roll_rim_zone_count(now_ms);
      }

      const len_cap = get_rim_len_cap_for_count(rim_active_count);
      const move = rim_dir * rim_speed * dt_ms;
      const active_zones = [];

      for (let i = 0; i < rim_active_count; i += 1) {
        const zone = rim_zones[i];
        if (!zone) {
          continue;
        }
        tick_rim_zone_length(zone, dt_ms, now_ms, len_cap);
        zone.start = normalize_rim_along(zone.start + move);
        active_zones.push(zone);
        paint_rim_zone(zone, rim_zone_kits[i]);
      }

      // 비활성 구간 키트는 비워 둡니다.
      for (let i = rim_active_count; i < rim_zone_kits.length; i += 1) {
        clear_rim_zone_kit(rim_zone_kits[i]);
      }

      paint_rim_base_gaps(active_zones);
    } catch (error) {
      console.error("비눗방울 테두리 두께 지점을 움직이지 못했습니다.", error);
    }
  }

  /**
   * 테두리 구간 상태를 처음 값으로 맞춥니다.
   */
  function reset_rim_state() {
    const first_start = random_between(0, RIM_CIRC);
    rim_zones = [
      create_rim_zone_state(first_start),
      create_rim_zone_state(first_start + RIM_CIRC * 0.5),
    ];
    rim_active_count = Math.random() < 0.5 ? 1 : 2;
    rim_dir = Math.random() < 0.5 ? 1 : -1;
    rim_speed = random_between(RIM_SPEED_MIN, RIM_SPEED_MAX);
    rim_next_dir_at = 0;
    rim_next_count_at = 0;
  }

  /**
   * 매 프레임 속도를 유지한 채 목표 쪽으로 살살 밀어, 구간이 끊기지 않게 떠다니게 합니다.
   * 비유하면 배기 꺼지지 않은 배가 뱃길을 바꿀 때처럼, 멈추지 않고 방향만 고칩니다.
   */
  function tick_float_joy(timestamp) {
    try {
      const float_wrap = document.getElementById("sketch_float_joy_wrap");
      if (!float_wrap || has_reduced_motion()) {
        float_joy_raf_id = 0;
        return;
      }
      if (!float_joy_last_time) {
        float_joy_last_time = timestamp;
      }
      // 탭이 오래 쉬었다가 돌아올 때 한 번에 멀리 점프하지 않도록 dt를 막습니다.
      const dt_ms = Math.min(32, Math.max(0, timestamp - float_joy_last_time));
      float_joy_last_time = timestamp;
      tick_rim_thickness_point(dt_ms, timestamp);

      if (float_joy_distance(float_joy_pos, float_joy_target) < FLOAT_JOY_RETARGET_DIST) {
        float_joy_target = pick_random_float_spot(float_joy_pos);
      }

      const frame_scale = dt_ms / 16.67;
      float_joy_vel.left += (float_joy_target.left - float_joy_pos.left) * FLOAT_JOY_STEER * dt_ms;
      float_joy_vel.top += (float_joy_target.top - float_joy_pos.top) * FLOAT_JOY_STEER * dt_ms;
      float_joy_vel.left *= Math.pow(FLOAT_JOY_FRICTION, frame_scale);
      float_joy_vel.top *= Math.pow(FLOAT_JOY_FRICTION, frame_scale);

      const speed = Math.sqrt(float_joy_vel.left * float_joy_vel.left + float_joy_vel.top * float_joy_vel.top);
      if (speed > FLOAT_JOY_MAX_SPEED) {
        const scale = FLOAT_JOY_MAX_SPEED / speed;
        float_joy_vel.left *= scale;
        float_joy_vel.top *= scale;
      }

      float_joy_pos.left += float_joy_vel.left * dt_ms;
      float_joy_pos.top += float_joy_vel.top * dt_ms;

      // 가장자리에서는 속도를 반대로 살짝 꺾어, 벽에 부딪혀 멈추는 느낌이 없게 합니다.
      if (float_joy_pos.left < FLOAT_JOY_LEFT_MIN) {
        float_joy_pos.left = FLOAT_JOY_LEFT_MIN;
        float_joy_vel.left = Math.abs(float_joy_vel.left) * 0.6;
        float_joy_target = pick_random_float_spot(float_joy_pos);
      } else if (float_joy_pos.left > FLOAT_JOY_LEFT_MAX) {
        float_joy_pos.left = FLOAT_JOY_LEFT_MAX;
        float_joy_vel.left = -Math.abs(float_joy_vel.left) * 0.6;
        float_joy_target = pick_random_float_spot(float_joy_pos);
      }
      if (float_joy_pos.top < FLOAT_JOY_TOP_MIN) {
        float_joy_pos.top = FLOAT_JOY_TOP_MIN;
        float_joy_vel.top = Math.abs(float_joy_vel.top) * 0.6;
        float_joy_target = pick_random_float_spot(float_joy_pos);
      } else if (float_joy_pos.top > FLOAT_JOY_TOP_MAX) {
        float_joy_pos.top = FLOAT_JOY_TOP_MAX;
        float_joy_vel.top = -Math.abs(float_joy_vel.top) * 0.6;
        float_joy_target = pick_random_float_spot(float_joy_pos);
      }

      float_wrap.style.left = float_joy_pos.left.toFixed(3) + "%";
      float_wrap.style.top = float_joy_pos.top.toFixed(3) + "%";
      maybe_change_pose_on_meteor_hit(float_wrap, timestamp);
      float_joy_raf_id = window.requestAnimationFrame(tick_float_joy);
    } catch (error) {
      float_joy_raf_id = 0;
      console.error("스케치 기쁨 캐릭터 움직임을 이어가지 못했습니다. 현재 자리에 머뭅니다.", error);
    }
  }

  /**
   * 빛 반사를 천천히 켰다가 끄고, 쉬는 시간도 페이드가 끝난 뒤에 이어집니다.
   * 비유하면 손전등을 천천히 밝혔다가 천천히 끄는 것과 같습니다.
   */
  function schedule_float_joy_shine(float_wrap, is_turn_on) {
    try {
      window.clearTimeout(float_joy_shine_timer_id);
      if (!float_wrap || has_reduced_motion()) {
        if (float_wrap) {
          float_wrap.classList.remove("is_shine_on");
        }
        return;
      }
      if (is_turn_on) {
        float_wrap.classList.add("is_shine_on");
        // 페이드인 시간 + 밝게 머무는 시간이 지난 뒤 끄기 시작합니다.
        const hold_ms = Math.round(random_between(FLOAT_JOY_SHINE_ON_MIN_MS, FLOAT_JOY_SHINE_ON_MAX_MS));
        float_joy_shine_timer_id = window.setTimeout(function turn_shine_off() {
          schedule_float_joy_shine(float_wrap, false);
        }, FLOAT_JOY_SHINE_FADE_MS + hold_ms);
        return;
      }
      float_wrap.classList.remove("is_shine_on");
      // 페이드아웃이 끝난 뒤, 랜덤으로 쉬었다가 다시 켭니다.
      const gap_ms = Math.round(random_between(FLOAT_JOY_SHINE_OFF_MIN_MS, FLOAT_JOY_SHINE_OFF_MAX_MS));
      float_joy_shine_timer_id = window.setTimeout(function turn_shine_on() {
        schedule_float_joy_shine(float_wrap, true);
      }, FLOAT_JOY_SHINE_FADE_MS + gap_ms);
    } catch (error) {
      console.error("비눗방울 빛 반사를 예약하지 못했습니다. 빛 없이 계속합니다.", error);
    }
  }

  /**
   * 시험용 기쁨 캐릭터를 두고, 끊김 없이 떠다니는 루프를 시작합니다.
   */
  function place_float_joy() {
    try {
      const float_wrap = document.getElementById("sketch_float_joy_wrap");
      const joy_layers = get_float_joy_layers();
      if (!float_wrap || !joy_layers[0] || !joy_layers[1]) {
        return;
      }
      if (float_joy_raf_id) {
        window.cancelAnimationFrame(float_joy_raf_id);
        float_joy_raf_id = 0;
      }
      window.clearTimeout(float_joy_shine_timer_id);
      float_wrap.classList.remove("is_shine_on");
      bind_rim_elements();
      reset_rim_state();
      float_joy_pos = pick_random_float_spot();
      float_joy_target = pick_random_float_spot(float_joy_pos);
      // 처음부터 아주 약한 속도를 주어, 출발 때 뚝 하고 움직이지 않게 합니다.
      float_joy_vel = {
        left: random_between(-FLOAT_JOY_MAX_SPEED * 0.35, FLOAT_JOY_MAX_SPEED * 0.35),
        top: random_between(-FLOAT_JOY_MAX_SPEED * 0.35, FLOAT_JOY_MAX_SPEED * 0.35),
      };
      float_joy_last_time = 0;
      float_joy_pose_ready_at = 0;
      float_joy_hit_star = null;
      float_joy_visible_layer = 0;
      float_joy_is_pose_fading = false;
      joy_layers[0].classList.add("is_pose_visible");
      joy_layers[1].classList.remove("is_pose_visible");
      joy_layers[1].removeAttribute("src");
      const start_pose = get_float_joy_pose_srcs()[0] || FLOAT_JOY_SRC;
      apply_float_joy_pose(start_pose, { is_instant: true });
      for (let i = 0; i < joy_layers.length; i += 1) {
        joy_layers[i].width = FLOAT_JOY_SIZE_PX;
        joy_layers[i].height = FLOAT_JOY_SIZE_PX;
      }
      float_wrap.style.width = FLOAT_JOY_SIZE_PX + "px";
      float_wrap.style.height = FLOAT_JOY_SIZE_PX + "px";
      float_wrap.style.transition = "none";
      float_wrap.style.left = float_joy_pos.left.toFixed(3) + "%";
      float_wrap.style.top = float_joy_pos.top.toFixed(3) + "%";
      if (has_reduced_motion()) {
        return;
      }
      // 처음에는 끈 상태로 두고, 랜덤 대기 후 빛 반사를 켭니다.
      schedule_float_joy_shine(float_wrap, false);
      float_joy_raf_id = window.requestAnimationFrame(tick_float_joy);
    } catch (error) {
      console.error("스케치 기쁨 캐릭터를 배치하지 못했습니다. 우주 배경만 보여 줍니다.", error);
    }
  }

  // 다른 모듈(js/design.js)에서 호출해도 오류가 나지 않도록 빈 함수를 유지합니다.
  root.prepare_sketch_arrival = function prepare_sketch_arrival() {};
  root.cancel_sketch_arrival = function cancel_sketch_arrival() {};

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build_space_background);
  } else {
    build_space_background();
  }
})();
