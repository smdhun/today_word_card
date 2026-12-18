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
  /* 상단 문장 영역 아래로 캐릭터 중심을 둘 때 남기는 여백(px)입니다. */
  const FLOAT_JOY_QUOTE_PAD_PX = 18;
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
  // 감정 버튼으로 바꿀 때는 더 짧게 교차 페이드합니다.
  const FLOAT_JOY_MOOD_POSE_FADE_MS = 400;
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
  // 지금 비눗방울에 보여줄 감정 id (joy/calm/excited/anxious/tired/sad)
  let float_mood_id = "joy";
  let float_joy_pose_ready_at = 0;
  let float_joy_hit_star = null;
  let float_joy_shine_timer_id = 0;
  let float_joy_current_pose_src = FLOAT_JOY_SRC;
  // 보이는 레이어 인덱스(0/1). 전환 때마다 서로 바꿉니다.
  let float_joy_visible_layer = 0;
  let float_joy_is_pose_fading = false;
  // 원본 JPG → 원형 방울(외곽 블러·중앙 선명) data URL 캐시입니다. 버전을 바꾸면 예전 캐시를 버립니다.
  const FLOAT_JOY_POSE_CACHE_VERSION = "bubble3";
  const float_joy_pose_transparent_cache = {};
  let shooting_star_nodes = [];
  /* 타로 비눗방울: 캐릭터와 같은 떠다님, 안쪽에 타로 카드 */
  let float_tarot_raf_id = 0;
  let float_tarot_last_time = 0;
  let float_tarot_pos = { top: 48, left: 28 };
  let float_tarot_vel = { top: 0, left: 0 };
  let float_tarot_target = { top: 48, left: 28 };
  let float_tarot_shine_timer_id = 0;
  let float_tarot_card = null;
  let float_tarot_auto_back_timer_id = 0;
  let float_tarot_flip_end_timer_id = 0;
  /* 얼굴찾기(렌즈) 비눗방울 */
  let float_face_raf_id = 0;
  let float_face_last_time = 0;
  let float_face_pos = { top: 36, left: 72 };
  let float_face_vel = { top: 0, left: 0 };
  let float_face_target = { top: 36, left: 72 };
  let float_face_shine_timer_id = 0;
  /* 카드 뒤집기 시간 · 앞면이 보인 뒤 다시 뒷면으로 돌아가는 대기 시간 */
  const FLOAT_TAROT_FLIP_MS = 700;
  const FLOAT_TAROT_FACE_HOLD_MS = 3000;
  const FLOAT_PAIR_MIN_GAP = 16;
  // 비눗방울 테두리: 가는 구간 1~2개가 원을 따라 이동하고, 양끝은 4단 테이퍼로 잇습니다.
  const RIM_RADIUS = 23;
  const RIM_CIRC = 2 * Math.PI * RIM_RADIUS;
  // 기본 테두리는 더 얇게, 움직이는 가는 구간은 더 밝게 대비를 줍니다.
  const RIM_THICK_PX = 0.26;
  const RIM_THIN_PX = 0.36;
  // 감정 색 전환 자국 두께: 기본 테두리보다 밝은(가는) 선입니다.
  const RIM_WIPE_STROKE_PX = RIM_THIN_PX;
  // 흐린 기본 선 → 밝은 구간으로 이어지는 중간 두께 4단계입니다.
  const RIM_TAPER_PX = [0.3, 0.32, 0.34, 0.35];
  const RIM_TAPER_KEYS = ["a", "b", "c", "d"];
  // 구간 한쪽마다 쓰는 길이 비율(합 0.32). 가운데는 가장 가는 구간입니다.
  const RIM_EDGE_FRACS = [0.09, 0.08, 0.08, 0.07];
  // 가는 구간을 조금 더 길게 두어, 외곽을 따라 움직이는 느낌이 잘 보이게 합니다.
  const RIM_LEN_MIN = 16;
  const RIM_LEN_MAX = 42;
  const RIM_SPEED_MIN = 0.024;
  const RIM_SPEED_MAX = 0.042;
  // 감정 색 칠할 때 가는 선 속도(한 바퀴 약 0.3초). 평소 떠다니기보다 빠르게 돕니다.
  const RIM_MOOD_WIPE_SPEED = 0.48;
  // 테두리 색이 이만큼 진행되면 캐릭터 전환을 시작해, 기다리는 느낌을 줄입니다.
  const RIM_MOOD_POSE_START_RATIO = 0.18;
  // 두 구간 사이에는 이만큼의 두꺼운 선이 남도록 띄웁니다.
  const RIM_MIN_GAP_BETWEEN = 22;
  // 길이 변화가 급하지 않도록, 목표에 천천히 따라갑니다.
  const RIM_LEN_FOLLOW = 0.00105;
  let rim_base_el = null;
  let rim_root_el = null;
  let rim_mood_wipe_el = null;
  // 가는 테두리가 한 바퀴 돌며 색을 칠하는 진행 상태(없으면 null)입니다.
  let rim_mood_wipe = null;
  // 감정 전환이 겹칠 때, 이전 테두리→캐릭터 예약 동작을 무시하기 위한 토큰입니다.
  let rim_mood_transition_token = 0;
  // 구간별 DOM: out 4개 + travel + in 4개
  let rim_zone_kits = [];
  // 구간별 상태: 시작 위치·길이(스프링)·다음 길이 갱신 시각
  let rim_zones = [];
  let rim_active_count = 1;
  let rim_dir = 1;
  let rim_speed = 0.03;
  let rim_next_dir_at = 0;
  let rim_next_count_at = 0;
  // 타로 방울 테두리(감정 색칠 없이, 가는 구간만 따로 움직입니다).
  let tarot_rim_base_el = null;
  let tarot_rim_zone_kits = [];
  let tarot_rim_zones = [];
  let tarot_rim_active_count = 1;
  let tarot_rim_dir = -1;
  let tarot_rim_speed = 0.028;
  let tarot_rim_next_dir_at = 0;
  let tarot_rim_next_count_at = 0;
  // 얼굴찾기 방울 테두리
  let face_rim_base_el = null;
  let face_rim_zone_kits = [];
  let face_rim_zones = [];
  let face_rim_active_count = 1;
  let face_rim_dir = 1;
  let face_rim_speed = 0.03;
  let face_rim_next_dir_at = 0;
  let face_rim_next_count_at = 0;
  /*
   * 감정별 비눗방울 테두리 색(캐릭터 몸 색과 같은 계열).
   * 기쁨=노랑, 평온=하늘, 설렘=분홍, 불안=보라, 피곤=녹청, 우울=남색.
   */
  const RIM_MOOD_COLORS = {
    joy: {
      stroke: "rgba(255, 236, 180, 0.92)",
      travel: "rgba(255, 250, 230, 1)",
      glow_near: "rgba(255, 245, 210, 0.8)",
      glow_mid: "rgba(245, 194, 107, 0.42)",
      glow_far: "rgba(212, 160, 70, 0.18)",
      title_tint: "#f5c26b",
      title_glow: "rgba(245, 194, 107, 0.3)",
    },
    calm: {
      stroke: "rgba(186, 230, 253, 0.92)",
      travel: "rgba(235, 250, 255, 1)",
      glow_near: "rgba(210, 240, 255, 0.8)",
      glow_mid: "rgba(125, 211, 252, 0.42)",
      glow_far: "rgba(56, 189, 248, 0.18)",
      title_tint: "#7dd3fc",
      title_glow: "rgba(125, 211, 252, 0.32)",
    },
    excited: {
      stroke: "rgba(255, 200, 208, 0.92)",
      travel: "rgba(255, 236, 240, 1)",
      glow_near: "rgba(255, 220, 226, 0.8)",
      glow_mid: "rgba(248, 133, 140, 0.42)",
      glow_far: "rgba(244, 114, 182, 0.18)",
      title_tint: "#f8898c",
      title_glow: "rgba(248, 133, 140, 0.32)",
    },
    anxious: {
      stroke: "rgba(216, 180, 254, 0.92)",
      travel: "rgba(245, 235, 255, 1)",
      glow_near: "rgba(230, 210, 255, 0.8)",
      glow_mid: "rgba(167, 139, 250, 0.42)",
      glow_far: "rgba(139, 92, 246, 0.18)",
      title_tint: "#c4b0ff",
      title_glow: "rgba(167, 139, 250, 0.32)",
    },
    tired: {
      stroke: "rgba(167, 220, 200, 0.9)",
      travel: "rgba(230, 250, 240, 1)",
      glow_near: "rgba(200, 240, 220, 0.75)",
      glow_mid: "rgba(94, 180, 150, 0.4)",
      glow_far: "rgba(45, 140, 120, 0.16)",
      title_tint: "#8ecfba",
      title_glow: "rgba(94, 180, 150, 0.3)",
    },
    sad: {
      stroke: "rgba(165, 180, 230, 0.9)",
      travel: "rgba(230, 236, 255, 1)",
      glow_near: "rgba(200, 210, 245, 0.75)",
      glow_mid: "rgba(99, 120, 200, 0.42)",
      glow_far: "rgba(70, 90, 170, 0.16)",
      title_tint: "#9aabd8",
      title_glow: "rgba(99, 120, 200, 0.32)",
    },
  };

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
   * 상단 문장이 열려 있으면 그 영역 아래로만 캐릭터가 오도록 top 최소값(%)을 계산합니다.
   */
  function get_float_joy_live_top_min() {
    try {
      const stage = document.getElementById("sketch_stage");
      const card = document.getElementById("result_card");
      if (!stage || !card || !card.classList.contains("is_sketch_open")) {
        return FLOAT_JOY_TOP_MIN;
      }
      const stage_rect = stage.getBoundingClientRect();
      if (stage_rect.height < 1) {
        return FLOAT_JOY_TOP_MIN;
      }
      const card_rect = card.getBoundingClientRect();
      // 캐릭터 중심 = 문장 하단 + 여백 + 반경. bob 흔들림도 살짝 반영합니다.
      const min_center_y = card_rect.bottom + FLOAT_JOY_QUOTE_PAD_PX + (FLOAT_JOY_SIZE_PX / 2) + 4;
      const top_pct = ((min_center_y - stage_rect.top) / stage_rect.height) * 100;
      const capped = Math.min(top_pct, FLOAT_JOY_TOP_MAX - 6);
      return Math.max(FLOAT_JOY_TOP_MIN, capped);
    } catch (error) {
      console.error("캐릭터 상단 한계를 계산하지 못했습니다.", error);
      return FLOAT_JOY_TOP_MIN;
    }
  }

  /**
   * 우주 안 안전한 범위에서 다음 목표 좌표(%)를 뽑습니다.
   * from_spot: 지금 자리(너무 가까운 점은 피함)
   * 이후 인자는 다른 방울들(캐릭터/타로/렌즈)과 겹치지 않게 피합니다.
   */
  function pick_random_float_spot(from_spot) {
    const avoid_spots = Array.prototype.slice.call(arguments, 1).filter(Boolean);
    const top_min = get_float_joy_live_top_min();
    let next_spot = {
      top: random_between(top_min, FLOAT_JOY_TOP_MAX),
      left: random_between(FLOAT_JOY_LEFT_MIN, FLOAT_JOY_LEFT_MAX),
    };
    let try_count = 0;
    while (try_count < 14) {
      const is_too_near_from = from_spot
        && float_joy_distance(from_spot, next_spot) < FLOAT_JOY_MIN_TARGET_GAP;
      let is_too_near_avoid = false;
      for (let i = 0; i < avoid_spots.length; i += 1) {
        if (float_joy_distance(avoid_spots[i], next_spot) < FLOAT_PAIR_MIN_GAP) {
          is_too_near_avoid = true;
          break;
        }
      }
      if (!is_too_near_from && !is_too_near_avoid) {
        break;
      }
      next_spot = {
        top: random_between(top_min, FLOAT_JOY_TOP_MAX),
        left: random_between(FLOAT_JOY_LEFT_MIN, FLOAT_JOY_LEFT_MAX),
      };
      try_count += 1;
    }
    return next_spot;
  }

  /**
   * 두 방울이 너무 가까우면 pos_a를 살짝 밀어냅니다.
   */
  function push_float_apart(pos_a, pos_b) {
    if (!pos_a || !pos_b) {
      return;
    }
    if (float_joy_distance(pos_a, pos_b) >= FLOAT_PAIR_MIN_GAP * 0.85) {
      return;
    }
    const dx = pos_a.left - pos_b.left;
    const dy = pos_a.top - pos_b.top;
    const dist = Math.max(0.001, Math.hypot(dx, dy));
    pos_a.left += (dx / dist) * 0.08;
    pos_a.top += (dy / dist) * 0.08;
  }

  /**
   * 화면 아래 기분 버튼에서 지금 고른 감정 id를 읽습니다.
   */
  function read_selected_mood_id() {
    try {
      const checked = document.querySelector('input[name="mood"]:checked');
      const mood_id = checked && checked.value ? String(checked.value) : "";
      if (mood_id && root.FACE_VIGNETTES && root.FACE_VIGNETTES[mood_id]) {
        return mood_id;
      }
    } catch (error) {
      console.error("고른 감정을 읽지 못했습니다. 기본 기쁨을 씁니다.", error);
    }
    return root.MOOD_DEFAULT || "joy";
  }

  /**
   * 감정별 캐릭터 포즈 이미지 주소 목록을 만듭니다. 아우라와 같은 덱을 씁니다.
   */
  function get_float_joy_pose_srcs() {
    if (float_joy_pose_srcs) {
      return float_joy_pose_srcs;
    }
    try {
      const folder = root.FACE_FOLDER || "images/faces/";
      const mood_id = float_mood_id || "joy";
      const mood_list = root.FACE_VIGNETTES && root.FACE_VIGNETTES[mood_id];
      if (Array.isArray(mood_list) && mood_list.length) {
        float_joy_pose_srcs = mood_list
          .map(function to_src(item) {
            return item && item.file ? folder + item.file : "";
          })
          .filter(Boolean);
      }
    } catch (error) {
      console.error("감정 포즈 목록을 읽지 못했습니다. 기본 이미지 하나만 씁니다.", error);
    }
    if (!float_joy_pose_srcs || !float_joy_pose_srcs.length) {
      float_joy_pose_srcs = [FLOAT_JOY_SRC];
    }
    return float_joy_pose_srcs;
  }

  /**
   * 비눗방울 테두리·상단 제목에 감정 대표색을 바로 적용합니다.
   */
  function apply_rim_mood_color(mood_id) {
    try {
      const palette = RIM_MOOD_COLORS[mood_id] || RIM_MOOD_COLORS.joy;
      const wrap = document.getElementById("sketch_float_joy_wrap");
      if (wrap) {
        wrap.style.setProperty("--rim_stroke", palette.stroke);
        // 도는 구간은 흰색에 가깝게 밝혀, 흐린 기본 선과 대비가 나게 합니다.
        wrap.style.setProperty(
          "--rim_travel_stroke",
          palette.travel || palette.stroke.replace(/[\d.]+\)$/, "1)")
        );
        wrap.style.setProperty("--rim_glow_near", palette.glow_near);
        wrap.style.setProperty("--rim_glow_mid", palette.glow_mid);
        wrap.style.setProperty("--rim_glow_far", palette.glow_far);
      }
      // 제목은 stage/intro에 있으므로 html 루트에 색 변수를 둡니다.
      const root_el = document.documentElement;
      root_el.style.setProperty("--sketch_title_tint", palette.title_tint);
      root_el.style.setProperty("--sketch_title_glow", palette.title_glow);
    } catch (error) {
      console.error("감정 색을 제목·테두리에 적용하지 못했습니다.", error);
    }
  }

  /**
   * 가는 테두리 색칠 자국을 숨기고 초기 상태로 되돌립니다.
   */
  function reset_rim_mood_wipe_visual() {
    if (rim_root_el) {
      rim_root_el.classList.remove("is_mood_wiping");
    }
    const wrap = document.getElementById("sketch_float_joy_wrap");
    if (wrap) {
      wrap.style.removeProperty("--rim_wipe_stroke");
    }
    if (!rim_mood_wipe_el) {
      return;
    }
    rim_mood_wipe_el.style.stroke = "transparent";
    paint_rim_arc(rim_mood_wipe_el, 0, 0, RIM_WIPE_STROKE_PX);
  }

  /**
   * 색칠이 끝난 뒤, 테두리 방향·개수 랜덤 전환을 다시 켭니다.
   */
  function resume_rim_random_schedule() {
    const now_ms = window.performance && performance.now ? performance.now() : Date.now();
    rim_next_dir_at = now_ms + random_between(5000, 12000);
    rim_next_count_at = now_ms + random_between(6000, 14000);
  }

  /**
   * 진행 중이던 감정 테두리 색칠을 취소합니다. (새 감정을 고르면 이전 예약을 버립니다.)
   */
  function cancel_rim_mood_wipe() {
    const was_wiping = Boolean(rim_mood_wipe);
    rim_mood_wipe = null;
    reset_rim_mood_wipe_visual();
    if (was_wiping) {
      resume_rim_random_schedule();
    }
  }

  /**
   * 가는 테두리가 한 바퀴 돌며 남긴 색 자국을 그립니다.
   * dir이 +면 시작점에서 시계 방향, -면 반대 방향으로 자국이 길어집니다.
   */
  function paint_rim_mood_wipe_trail() {
    if (!rim_mood_wipe || !rim_mood_wipe_el) {
      return;
    }
    const traveled = Math.min(RIM_CIRC, Math.max(0, rim_mood_wipe.traveled));
    const origin = rim_mood_wipe.origin_along;
    if (rim_mood_wipe.dir >= 0) {
      paint_rim_arc(rim_mood_wipe_el, origin, traveled, RIM_WIPE_STROKE_PX);
      return;
    }
    paint_rim_arc(rim_mood_wipe_el, origin - traveled, traveled, RIM_WIPE_STROKE_PX);
  }

  /**
   * 가는 테두리가 한 바퀴를 마치면 전체 테두리 색을 맞추고, 캐릭터 교체를 이어갑니다.
   */
  function finish_rim_mood_wipe() {
    if (!rim_mood_wipe) {
      return;
    }
    const mood_id = rim_mood_wipe.mood_id;
    const on_done = rim_mood_wipe.on_done;
    const on_pose_start = rim_mood_wipe.on_pose_start;
    const has_started_pose = rim_mood_wipe.has_started_pose;
    rim_mood_wipe = null;
    apply_rim_mood_color(mood_id);
    reset_rim_mood_wipe_visual();
    resume_rim_random_schedule();
    // 중간에 캐릭터 전환이 안 불렸으면 여기서라도 바꿉니다.
    if (!has_started_pose && typeof on_pose_start === "function") {
      on_pose_start();
    }
    if (typeof on_done === "function") {
      on_done();
    }
  }

  /**
   * 지금 돌고 있는 가는 테두리 위치에서 새 감정 색 칠을 시작합니다.
   * 가는 선이 빠르게 한 바퀴 돌며 색을 남기고, 중간에 on_pose_start·끝나면 on_done을 호출합니다.
   */
  function sweep_rim_mood_color(mood_id, hooks) {
    const sweep_hooks = hooks || {};
    const on_done = sweep_hooks.on_done;
    const on_pose_start = sweep_hooks.on_pose_start;
    try {
      const palette = RIM_MOOD_COLORS[mood_id] || RIM_MOOD_COLORS.joy;
      cancel_rim_mood_wipe();

      // 움직임 줄이기면 한 번에 색만 맞추고 바로 다음 단계로 갑니다.
      if (has_reduced_motion() || !rim_mood_wipe_el || !rim_root_el) {
        apply_rim_mood_color(mood_id);
        if (typeof on_pose_start === "function") {
          on_pose_start();
        } else if (typeof on_done === "function") {
          on_done();
        }
        return;
      }

      // 가는 구간이 없으면 기본 상태를 만들어 둡니다.
      if (!rim_zones.length) {
        reset_rim_state();
      }

      // 광채·제목은 먼저 바꾸고, 선 색은 가는 테두리가 돌며 칠합니다.
      const wrap = document.getElementById("sketch_float_joy_wrap");
      if (wrap) {
        wrap.style.setProperty("--rim_glow_near", palette.glow_near);
        wrap.style.setProperty("--rim_glow_mid", palette.glow_mid);
        wrap.style.setProperty("--rim_glow_far", palette.glow_far);
        wrap.style.setProperty("--rim_wipe_stroke", palette.stroke);
      }
      const root_el = document.documentElement;
      root_el.style.setProperty("--sketch_title_tint", palette.title_tint);
      root_el.style.setProperty("--sketch_title_glow", palette.title_glow);

      const lead_zone = rim_zones[0];
      const wipe_dir = rim_dir >= 0 ? 1 : -1;
      rim_mood_wipe_el.style.stroke = palette.stroke;
      rim_root_el.classList.add("is_mood_wiping");
      rim_mood_wipe = {
        mood_id: mood_id,
        origin_along: lead_zone ? lead_zone.start : 0,
        traveled: 0,
        dir: wipe_dir,
        has_started_pose: false,
        on_pose_start: on_pose_start,
        on_done: on_done,
      };
      // 색칠하는 동안 방향이 바뀌지 않도록 잠급니다.
      rim_dir = wipe_dir;
      rim_next_dir_at = Number.POSITIVE_INFINITY;
      rim_next_count_at = Number.POSITIVE_INFINITY;
      paint_rim_mood_wipe_trail();
    } catch (error) {
      console.error("테두리 색을 돌리며 바꾸지 못했습니다. 바로 색을 맞춥니다.", error);
      apply_rim_mood_color(mood_id);
      cancel_rim_mood_wipe();
      if (typeof on_pose_start === "function") {
        on_pose_start();
      } else if (typeof on_done === "function") {
        on_done();
      }
    }
  }

  /**
   * 감정 포즈 목록에서 하나를 고릅니다.
   * exclude_src가 있으면 바로 직전에 보인 포즈는 빼고 골라, 같은 모습이 연달아 나오지 않게 합니다.
   */
  function pick_float_pose_src(exclude_src) {
    const poses = get_float_joy_pose_srcs();
    if (!poses.length) {
      return FLOAT_JOY_SRC;
    }
    const current = normalize_pose_src(exclude_src);
    const other_poses = current
      ? poses.filter(function is_other_pose(pose_src) {
          return normalize_pose_src(pose_src) !== current;
        })
      : poses.slice();
    const pool = other_poses.length ? other_poses : poses;
    return pool[Math.floor(Math.random() * pool.length)] || FLOAT_JOY_SRC;
  }

  /**
   * 고른 포즈로 캐릭터를 교차 페이드합니다. (감정 버튼용으로 짧게)
   */
  function change_float_pose_after_mood(previous_pose_src) {
    const next_src = pick_float_pose_src(previous_pose_src);
    apply_float_joy_pose(next_src, {
      is_instant: false,
      fade_ms: FLOAT_JOY_MOOD_POSE_FADE_MS,
    });
    float_joy_pose_ready_at = (window.performance && performance.now
      ? performance.now()
      : Date.now()) + FLOAT_JOY_POSE_COOLDOWN_MS;
  }

  /**
   * 비눗방울 안 캐릭터를 고른 감정의 그림으로 바꿉니다.
   * 다른 감정: 테두리 색이 원을 따라 바뀐 뒤, 가운데 캐릭터가 서서히 바뀝니다.
   * 같은 감정: 테두리는 그대로 두고 캐릭터만 교차 페이드합니다.
   */
  function set_sketch_float_mood(mood_id) {
    try {
      const next_mood = String(mood_id || "");
      if (!next_mood || !root.FACE_VIGNETTES || !root.FACE_VIGNETTES[next_mood]) {
        console.error("알 수 없는 감정이라 비눗방울 캐릭터를 바꾸지 못했습니다.", mood_id);
        return;
      }
      const previous_pose_src = float_joy_current_pose_src;
      const is_same_mood = next_mood === float_mood_id && float_joy_pose_srcs && float_joy_pose_srcs.length;
      float_mood_id = next_mood;
      rim_mood_transition_token += 1;
      const transition_token = rim_mood_transition_token;

      // 같은 감정을 다시 누르면 테두리는 두고 캐릭터만 바꿉니다.
      if (is_same_mood) {
        cancel_rim_mood_wipe();
        change_float_pose_after_mood(previous_pose_src);
        return;
      }

      // 감정이 바뀌면 포즈 목록을 새로 읽고, 테두리 색이 조금 진행되면 캐릭터도 같이 바꿉니다.
      float_joy_pose_srcs = null;
      sweep_rim_mood_color(next_mood, {
        on_pose_start: function on_rim_pose_start() {
          if (transition_token !== rim_mood_transition_token) {
            return;
          }
          change_float_pose_after_mood(previous_pose_src);
        },
      });
    } catch (error) {
      console.error("비눗방울 캐릭터를 감정에 맞게 바꾸지 못했습니다. 다시 골라 주세요.", error);
    }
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
   * 가운데를 정사각으로 잘라, 가로로 긴 JPG에서도 캐릭터가 방울 안에 잘 담기게 합니다.
   */
  function crop_pose_center_square(source_canvas, cover_ratio) {
    try {
      const width = source_canvas.width;
      const height = source_canvas.height;
      if (width < 8 || height < 8) {
        return null;
      }
      const ratio = Math.min(0.95, Math.max(0.55, cover_ratio || 0.88));
      const side = Math.max(8, Math.floor(Math.min(width, height) * ratio));
      const sx = Math.max(0, Math.floor((width - side) / 2));
      // 발이 잘리지 않도록 살짝 아래를 더 담습니다.
      const sy = Math.max(0, Math.min(height - side, Math.floor((height - side) * 0.58)));
      const out = document.createElement("canvas");
      out.width = side;
      out.height = side;
      const out_ctx = out.getContext("2d");
      if (!out_ctx) {
        return null;
      }
      out_ctx.drawImage(source_canvas, sx, sy, side, side, 0, 0, side, side);
      return out;
    } catch (error) {
      console.error("가운데 정사각으로 자르지 못했습니다.", error);
      return null;
    }
  }

  /**
   * 정사각 이미지에 3D 비눗방울 깊이를 넣습니다.
   * 바깥은 흐리게, 가운데로 올수록 선명해지고, 맨 가장자리는 투명하게 녹습니다.
   * (유리구슬을 가까이서 보면 테두리는 뿌옇고 중심만 또렷한 것과 같습니다.)
   */
  function apply_bubble_circle_fade(canvas) {
    try {
      const width = canvas.width;
      const height = canvas.height;
      const ctx = canvas.getContext("2d");
      if (!ctx || width < 4 || height < 4) {
        return;
      }
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) / 2;
      const blur_px = Math.max(2.5, radius * 0.058);

      // 1) 선명한 원본을 따로 보관합니다.
      const sharp = document.createElement("canvas");
      sharp.width = width;
      sharp.height = height;
      const sharp_ctx = sharp.getContext("2d");
      if (!sharp_ctx) {
        return;
      }
      sharp_ctx.drawImage(canvas, 0, 0);

      // 2) 같은 그림을 살짝 크게 블러해, 외곽용 레이어를 만듭니다.
      const blur = document.createElement("canvas");
      blur.width = width;
      blur.height = height;
      const blur_ctx = blur.getContext("2d");
      if (!blur_ctx) {
        return;
      }
      blur_ctx.filter = "blur(" + blur_px.toFixed(2) + "px)";
      blur_ctx.drawImage(sharp, 0, 0);
      blur_ctx.filter = "none";

      // 3) 선명 레이어는 가운데만 남기고, 바깥으로 갈수록 지웁니다.
      const sharp_masked = document.createElement("canvas");
      sharp_masked.width = width;
      sharp_masked.height = height;
      const sharp_mask_ctx = sharp_masked.getContext("2d");
      if (!sharp_mask_ctx) {
        return;
      }
      sharp_mask_ctx.drawImage(sharp, 0, 0);
      const focus_mask = sharp_mask_ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.16,
        cx,
        cy,
        radius * 0.9
      );
      focus_mask.addColorStop(0, "rgba(0, 0, 0, 1)");
      focus_mask.addColorStop(0.38, "rgba(0, 0, 0, 1)");
      focus_mask.addColorStop(0.68, "rgba(0, 0, 0, 0.55)");
      focus_mask.addColorStop(0.88, "rgba(0, 0, 0, 0.12)");
      focus_mask.addColorStop(1, "rgba(0, 0, 0, 0)");
      sharp_mask_ctx.globalCompositeOperation = "destination-in";
      sharp_mask_ctx.fillStyle = focus_mask;
      sharp_mask_ctx.fillRect(0, 0, width, height);

      // 4) 아래: 흐린 층, 위: 가운데 선명 층을 겹칩니다.
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(blur, 0, 0);
      ctx.drawImage(sharp_masked, 0, 0);

      // 5) 맨 바깥은 알파를 줄여 우주 배경에 자연스럽게 녹입니다.
      const edge_mask = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.52,
        cx,
        cy,
        radius
      );
      edge_mask.addColorStop(0, "rgba(0, 0, 0, 1)");
      edge_mask.addColorStop(0.55, "rgba(0, 0, 0, 1)");
      edge_mask.addColorStop(0.76, "rgba(0, 0, 0, 0.72)");
      edge_mask.addColorStop(0.9, "rgba(0, 0, 0, 0.28)");
      edge_mask.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = edge_mask;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    } catch (error) {
      console.error("비눗방울 원형 페이드를 적용하지 못했습니다.", error);
    }
  }

  /**
   * 원본 캐릭터 JPG를 그대로 쓰되, 원형 방울 + 외곽 페이드 PNG로 만듭니다.
   * (색으로 배경을 지우지 않아 캐릭터 일부가 같이 지워지지 않습니다.)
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
        const squared = crop_pose_center_square(canvas, 0.9) || canvas;
        apply_bubble_circle_fade(squared);
        const bubble_src = squared.toDataURL("image/png");
        float_joy_pose_transparent_cache[cache_key] = bubble_src;
        on_done(bubble_src);
      } catch (error) {
        console.error("비눗방울 이미지를 만들지 못했습니다. 원본 그림을 그대로 씁니다.", error);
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
   * 캐릭터 페이드용 두 장의 img를 가져옵니다.
   */
  function get_float_joy_layers() {
    return [
      document.getElementById("sketch_float_joy"),
      document.getElementById("sketch_float_joy_b"),
    ];
  }

  /**
   * 포즈를 적용합니다. 원형 방울로 만든 뒤, 필요할 때 부드럽게 교차 페이드합니다.
   */
  function apply_float_joy_pose(original_src, options) {
    const pose_options = options || {};
    const is_instant = Boolean(pose_options.is_instant);
    const fade_ms = Number(pose_options.fade_ms) > 0
      ? Number(pose_options.fade_ms)
      : FLOAT_JOY_POSE_FADE_MS;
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
        shown.style.transitionDuration = "";
        hidden.style.transitionDuration = "";
        shown.setAttribute("src", transparent_src);
        shown.classList.add("is_pose_visible");
        hidden.classList.remove("is_pose_visible");
        hidden.removeAttribute("src");
        float_joy_is_pose_fading = false;
        return;
      }

      // 새 포즈를 숨은 장에 올린 뒤, 투명도를 바꿔 겹쳐 보이게 합니다.
      float_joy_is_pose_fading = true;
      const fade_sec = (fade_ms / 1000).toFixed(2) + "s";
      shown.style.transitionDuration = fade_sec;
      hidden.style.transitionDuration = fade_sec;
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
        if (shown) {
          shown.style.transitionDuration = "";
        }
        if (hidden) {
          hidden.style.transitionDuration = "";
        }
      }, fade_ms);
    });
  }

  /**
   * 지금과 다른 포즈 주소를 고릅니다. (유성 충돌 등에서 재사용)
   */
  function pick_other_float_joy_pose(current_src) {
    return pick_float_pose_src(current_src);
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
   * 비눗방울 SVG 안에서 zone 키트 목록을 만듭니다.
   */
  function collect_rim_zone_kits(rim_root) {
    const kits = [];
    if (!rim_root) {
      return kits;
    }
    const zone_roots = rim_root.querySelectorAll(".rim_zone");
    for (let i = 0; i < zone_roots.length; i += 1) {
      kits.push(bind_rim_zone_kit(zone_roots[i]));
    }
    return kits;
  }

  /**
   * 오로라·타로 비눗방울 테두리 DOM을 한 번 찾아 둡니다.
   */
  function bind_rim_elements() {
    const rim_root = document.querySelector("#sketch_float_joy_wrap .sketch_float_joy_rim");
    if (!rim_root) {
      rim_root_el = null;
      rim_base_el = null;
      rim_mood_wipe_el = null;
      rim_zone_kits = [];
    } else {
      rim_root_el = rim_root;
      rim_base_el = rim_root.querySelector(".rim_base");
      rim_mood_wipe_el = rim_root.querySelector(".rim_mood_wipe");
      reset_rim_mood_wipe_visual();
      rim_zone_kits = collect_rim_zone_kits(rim_root);
    }

    const tarot_rim_root = document.querySelector("#sketch_float_tarot_wrap .sketch_float_joy_rim");
    if (!tarot_rim_root) {
      tarot_rim_base_el = null;
      tarot_rim_zone_kits = [];
    } else {
      tarot_rim_base_el = tarot_rim_root.querySelector(".rim_base");
      tarot_rim_zone_kits = collect_rim_zone_kits(tarot_rim_root);
    }

    const face_rim_root = document.querySelector("#sketch_float_face_wrap .sketch_float_joy_rim");
    if (!face_rim_root) {
      face_rim_base_el = null;
      face_rim_zone_kits = [];
      return;
    }
    face_rim_base_el = face_rim_root.querySelector(".rim_base");
    face_rim_zone_kits = collect_rim_zone_kits(face_rim_root);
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
  function paint_rim_base_gaps(base_el, active_zones) {
    if (!base_el || !active_zones.length) {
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
    base_el.setAttribute("stroke-width", String(RIM_THICK_PX));
    base_el.setAttribute("stroke-dasharray", dash_parts.join(" "));
    base_el.setAttribute("stroke-dashoffset", String(-normalize_rim_along(pattern_start)));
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
  function roll_rim_zone_count_for(rim_state, now_ms) {
    const next_count = Math.random() < 0.55 ? 1 : 2;
    if (next_count === 2 && rim_state.zones.length >= 2) {
      // 두 번째는 첫 구간 반대편 근처에 두어 겹침을 피합니다.
      const opposite = normalize_rim_along(rim_state.zones[0].start + RIM_CIRC * 0.5);
      rim_state.zones[1] = create_rim_zone_state(opposite);
      rim_state.zones[1].next_len_at = now_ms + random_between(400, 1200);
    }
    rim_state.active_count = next_count;
    rim_state.next_count_at = now_ms + random_between(6000, 14000);
  }

  /**
   * 한 방울의 가는 구간을 한 프레임 그립니다. (오로라·타로 공용)
   */
  function tick_one_rim_motion(rim_state, dt_ms, now_ms, forced_dir) {
    if (!rim_state.base_el || !rim_state.zone_kits.length || !rim_state.zones.length) {
      return 0;
    }

    if (forced_dir) {
      rim_state.dir = forced_dir;
    } else {
      if (now_ms >= rim_state.next_dir_at) {
        rim_state.dir = Math.random() < 0.5 ? 1 : -1;
        rim_state.speed = random_between(RIM_SPEED_MIN, RIM_SPEED_MAX);
        rim_state.next_dir_at = now_ms + random_between(5000, 12000);
      }
      if (now_ms >= rim_state.next_count_at) {
        roll_rim_zone_count_for(rim_state, now_ms);
      }
    }

    const len_cap = get_rim_len_cap_for_count(rim_state.active_count);
    const move_speed = forced_dir ? RIM_MOOD_WIPE_SPEED : rim_state.speed;
    const move = rim_state.dir * move_speed * dt_ms;
    const active_zones = [];

    for (let i = 0; i < rim_state.active_count; i += 1) {
      const zone = rim_state.zones[i];
      if (!zone) {
        continue;
      }
      tick_rim_zone_length(zone, dt_ms, now_ms, len_cap);
      zone.start = normalize_rim_along(zone.start + move);
      active_zones.push(zone);
      paint_rim_zone(zone, rim_state.zone_kits[i]);
    }

    for (let i = rim_state.active_count; i < rim_state.zone_kits.length; i += 1) {
      clear_rim_zone_kit(rim_state.zone_kits[i]);
    }

    paint_rim_base_gaps(rim_state.base_el, active_zones);
    return move;
  }

  /**
   * 오로라 방울용 테두리 상태 묶음입니다.
   */
  function get_joy_rim_state() {
    return {
      base_el: rim_base_el,
      zone_kits: rim_zone_kits,
      zones: rim_zones,
      active_count: rim_active_count,
      dir: rim_dir,
      speed: rim_speed,
      next_dir_at: rim_next_dir_at,
      next_count_at: rim_next_count_at,
    };
  }

  /**
   * tick 후 바뀐 오로라 테두리 값을 다시 저장합니다.
   */
  function save_joy_rim_state(rim_state) {
    rim_zones = rim_state.zones;
    rim_active_count = rim_state.active_count;
    rim_dir = rim_state.dir;
    rim_speed = rim_state.speed;
    rim_next_dir_at = rim_state.next_dir_at;
    rim_next_count_at = rim_state.next_count_at;
  }

  /**
   * 타로 방울용 테두리 상태 묶음입니다.
   */
  function get_tarot_rim_state() {
    return {
      base_el: tarot_rim_base_el,
      zone_kits: tarot_rim_zone_kits,
      zones: tarot_rim_zones,
      active_count: tarot_rim_active_count,
      dir: tarot_rim_dir,
      speed: tarot_rim_speed,
      next_dir_at: tarot_rim_next_dir_at,
      next_count_at: tarot_rim_next_count_at,
    };
  }

  /**
   * tick 후 바뀐 타로 테두리 값을 다시 저장합니다.
   */
  function save_tarot_rim_state(rim_state) {
    tarot_rim_zones = rim_state.zones;
    tarot_rim_active_count = rim_state.active_count;
    tarot_rim_dir = rim_state.dir;
    tarot_rim_speed = rim_state.speed;
    tarot_rim_next_dir_at = rim_state.next_dir_at;
    tarot_rim_next_count_at = rim_state.next_count_at;
  }

  /**
   * 얼굴찾기 방울용 테두리 상태 묶음입니다.
   */
  function get_face_rim_state() {
    return {
      base_el: face_rim_base_el,
      zone_kits: face_rim_zone_kits,
      zones: face_rim_zones,
      active_count: face_rim_active_count,
      dir: face_rim_dir,
      speed: face_rim_speed,
      next_dir_at: face_rim_next_dir_at,
      next_count_at: face_rim_next_count_at,
    };
  }

  /**
   * tick 후 바뀐 얼굴찾기 테두리 값을 다시 저장합니다.
   */
  function save_face_rim_state(rim_state) {
    face_rim_zones = rim_state.zones;
    face_rim_active_count = rim_state.active_count;
    face_rim_dir = rim_state.dir;
    face_rim_speed = rim_state.speed;
    face_rim_next_dir_at = rim_state.next_dir_at;
    face_rim_next_count_at = rim_state.next_count_at;
  }

  /**
   * 가는 구간 길이를 부드럽게 늘였다 줄이고, 1~2개가 테두리를 따라 돌게 합니다.
   * 감정 색 전환 중이면 같은 이동량만큼 가는 선 자국도 늘립니다.
   */
  function tick_rim_thickness_point(dt_ms, now_ms) {
    try {
      if (has_reduced_motion()) {
        return;
      }

      const joy_state = get_joy_rim_state();
      const forced_dir = rim_mood_wipe ? rim_mood_wipe.dir : 0;
      const move = tick_one_rim_motion(joy_state, dt_ms, now_ms, forced_dir);
      save_joy_rim_state(joy_state);

      // 타로·렌즈 방울도 같은 방식으로, 방향만 따로 돌립니다.
      const tarot_state = get_tarot_rim_state();
      tick_one_rim_motion(tarot_state, dt_ms, now_ms, 0);
      save_tarot_rim_state(tarot_state);

      const face_state = get_face_rim_state();
      tick_one_rim_motion(face_state, dt_ms, now_ms, 0);
      save_face_rim_state(face_state);

      // 가는 테두리가 움직인 만큼 새 감정 색 자국을 늘립니다.
      if (rim_mood_wipe) {
        rim_mood_wipe.traveled += Math.abs(move);
        paint_rim_mood_wipe_trail();
        // 색이 조금 번지면 캐릭터 전환을 시작해, 테두리와 겹쳐 보이게 합니다.
        if (
          !rim_mood_wipe.has_started_pose &&
          rim_mood_wipe.traveled >= RIM_CIRC * RIM_MOOD_POSE_START_RATIO
        ) {
          rim_mood_wipe.has_started_pose = true;
          if (typeof rim_mood_wipe.on_pose_start === "function") {
            rim_mood_wipe.on_pose_start();
          }
        }
        if (rim_mood_wipe.traveled >= RIM_CIRC) {
          finish_rim_mood_wipe();
        }
      }
    } catch (error) {
      console.error("비눗방울 테두리 두께 지점을 움직이지 못했습니다.", error);
    }
  }

  /**
   * 테두리 구간 상태(오로라·타로)를 처음 값으로 맞춥니다.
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

    const tarot_start = random_between(0, RIM_CIRC);
    tarot_rim_zones = [
      create_rim_zone_state(tarot_start),
      create_rim_zone_state(tarot_start + RIM_CIRC * 0.5),
    ];
    tarot_rim_active_count = Math.random() < 0.5 ? 1 : 2;
    tarot_rim_dir = Math.random() < 0.5 ? 1 : -1;
    tarot_rim_speed = random_between(RIM_SPEED_MIN, RIM_SPEED_MAX);
    tarot_rim_next_dir_at = 0;
    tarot_rim_next_count_at = 0;

    const face_start = random_between(0, RIM_CIRC);
    face_rim_zones = [
      create_rim_zone_state(face_start),
      create_rim_zone_state(face_start + RIM_CIRC * 0.5),
    ];
    face_rim_active_count = Math.random() < 0.5 ? 1 : 2;
    face_rim_dir = Math.random() < 0.5 ? 1 : -1;
    face_rim_speed = random_between(RIM_SPEED_MIN, RIM_SPEED_MAX);
    face_rim_next_dir_at = 0;
    face_rim_next_count_at = 0;

    // 스케치를 다시 열면 진행 중이던 색칠도 초기화합니다.
    cancel_rim_mood_wipe();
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
        float_joy_target = pick_random_float_spot(float_joy_pos, float_tarot_pos, float_face_pos);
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

      // 상단 문장 영역에는 들어가지 않도록 top 하한을 매 프레임 다시 읽습니다.
      const live_top_min = get_float_joy_live_top_min();
      if (float_joy_target.top < live_top_min) {
        float_joy_target.top = live_top_min + random_between(2, 8);
      }

      // 가장자리에서는 속도를 반대로 살짝 꺾어, 벽에 부딪혀 멈추는 느낌이 없게 합니다.
      if (float_joy_pos.left < FLOAT_JOY_LEFT_MIN) {
        float_joy_pos.left = FLOAT_JOY_LEFT_MIN;
        float_joy_vel.left = Math.abs(float_joy_vel.left) * 0.6;
        float_joy_target = pick_random_float_spot(float_joy_pos, float_tarot_pos, float_face_pos);
      } else if (float_joy_pos.left > FLOAT_JOY_LEFT_MAX) {
        float_joy_pos.left = FLOAT_JOY_LEFT_MAX;
        float_joy_vel.left = -Math.abs(float_joy_vel.left) * 0.6;
        float_joy_target = pick_random_float_spot(float_joy_pos, float_tarot_pos, float_face_pos);
      }
      if (float_joy_pos.top < live_top_min) {
        float_joy_pos.top = live_top_min;
        float_joy_vel.top = Math.abs(float_joy_vel.top) * 0.6;
        float_joy_target = pick_random_float_spot(float_joy_pos, float_tarot_pos, float_face_pos);
      } else if (float_joy_pos.top > FLOAT_JOY_TOP_MAX) {
        float_joy_pos.top = FLOAT_JOY_TOP_MAX;
        float_joy_vel.top = -Math.abs(float_joy_vel.top) * 0.6;
        float_joy_target = pick_random_float_spot(float_joy_pos, float_tarot_pos, float_face_pos);
      }

      // 타로·렌즈 방울과 너무 가까우면 살짝 밀어냅니다.
      push_float_apart(float_joy_pos, float_tarot_pos);
      push_float_apart(float_joy_pos, float_face_pos);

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
      // 스케치에 들어올 때, 이미 고른 감정 캐릭터·테두리 색으로 시작합니다.
      float_mood_id = read_selected_mood_id();
      float_joy_pose_srcs = null;
      apply_rim_mood_color(float_mood_id);
      joy_layers[0].classList.add("is_pose_visible");
      joy_layers[1].classList.remove("is_pose_visible");
      joy_layers[1].removeAttribute("src");
      // 처음 등장하는 캐릭터 모양은 감정 포즈 중 랜덤으로 고릅니다.
      const start_pose = pick_float_pose_src(null);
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

  /**
   * 타로 태그에서 쓰는 덮인 뒷면 그림 경로입니다.
   * (문양 없는 남색 뒷면 — 방울 안에서도 같은 이미지를 씁니다.)
   */
  function get_float_tarot_back_src() {
    const folder = root.TAROT_FOLDER || "images/tarot/";
    return folder + "back_plain.jpg?v=20261123az";
  }

  /**
   * 타로 방울 뒤집기·자동 뒷면 타이머를 모두 멈춥니다.
   */
  function clear_float_tarot_flip_timers() {
    window.clearTimeout(float_tarot_auto_back_timer_id);
    window.clearTimeout(float_tarot_flip_end_timer_id);
    float_tarot_auto_back_timer_id = 0;
    float_tarot_flip_end_timer_id = 0;
  }

  /**
   * 앞면이 일정 시간 보이면 다시 뒷면으로 뒤집히게 예약합니다.
   */
  function schedule_float_tarot_auto_back() {
    window.clearTimeout(float_tarot_auto_back_timer_id);
    float_tarot_auto_back_timer_id = window.setTimeout(function on_float_tarot_hold_end() {
      float_tarot_auto_back_timer_id = 0;
      flip_float_tarot_to_back();
    }, FLOAT_TAROT_FACE_HOLD_MS);
  }

  /**
   * 앞면 이미지에 뽑힌 카드 그림을 넣습니다. (뒤집기와 별개)
   */
  function paint_float_tarot_face_image(card) {
    const face_image = document.getElementById("sketch_float_tarot_card");
    if (!face_image || !card) {
      return;
    }
    float_tarot_card = card;
    const src = typeof root.tarot_face_src === "function"
      ? root.tarot_face_src(card)
      : ((root.TAROT_FOLDER || "images/tarot/") + card.file);
    face_image.src = src;
    face_image.alt = card.name ? (card.name + " 카드") : "";
    if (typeof root.prepare_tarot_face === "function") {
      root.prepare_tarot_face(card).then(function on_ready_face(ready_src) {
        if (float_tarot_card === card && ready_src && face_image.src !== ready_src) {
          face_image.src = ready_src;
        }
      }).catch(function on_face_failed() {
        // 번역 그림이 없어도 한국어 그림으로 충분합니다.
      });
    }
  }

  /**
   * 타로 비눗방울을 뒷면으로 둡니다. (즉시, 애니메이션 없음 — 초기 배치용)
   */
  function set_float_tarot_card_back() {
    try {
      clear_float_tarot_flip_timers();
      const flipper = document.getElementById("sketch_float_tarot_flipper");
      const back_image = document.getElementById("sketch_float_tarot_back");
      const face_image = document.getElementById("sketch_float_tarot_card");
      float_tarot_card = null;
      if (flipper) {
        flipper.classList.remove("is_face_up");
      }
      if (back_image) {
        back_image.src = get_float_tarot_back_src();
        back_image.alt = "타로 카드 뒷면";
      }
      if (face_image) {
        face_image.src = get_float_tarot_back_src();
        face_image.alt = "";
      }
    } catch (error) {
      console.error("타로 비눗방울 뒷면을 보여 주지 못했습니다.", error);
    }
  }

  /**
   * 앞면 → 뒷면으로 카드 뒤집기 효과를 재생합니다.
   */
  function flip_float_tarot_to_back() {
    try {
      window.clearTimeout(float_tarot_auto_back_timer_id);
      float_tarot_auto_back_timer_id = 0;
      const flipper = document.getElementById("sketch_float_tarot_flipper");
      if (!flipper) {
        set_float_tarot_card_back();
        return;
      }
      if (!flipper.classList.contains("is_face_up")) {
        float_tarot_card = null;
        return;
      }
      flipper.classList.remove("is_face_up");
      window.clearTimeout(float_tarot_flip_end_timer_id);
      const settle_ms = has_reduced_motion() ? 0 : FLOAT_TAROT_FLIP_MS;
      float_tarot_flip_end_timer_id = window.setTimeout(function on_flip_back_done() {
        float_tarot_flip_end_timer_id = 0;
        float_tarot_card = null;
        const face_image = document.getElementById("sketch_float_tarot_card");
        if (face_image) {
          face_image.alt = "";
        }
      }, settle_ms);
    } catch (error) {
      console.error("타로 비눗방울을 뒷면으로 뒤집지 못했습니다.", error);
      set_float_tarot_card_back();
    }
  }

  /**
   * 뒷면 → 앞면(타로 캐릭터)으로 카드 뒤집기 효과를 재생합니다.
   * 이미 앞면이면 그림만 바꾸고, 자동 뒷면 타이머를 다시 겁니다.
   */
  function set_float_tarot_card_face(card) {
    try {
      const flipper = document.getElementById("sketch_float_tarot_flipper");
      const face_image = document.getElementById("sketch_float_tarot_card");
      if (!flipper || !face_image || !card) {
        return;
      }
      paint_float_tarot_face_image(card);
      window.clearTimeout(float_tarot_flip_end_timer_id);
      float_tarot_flip_end_timer_id = 0;

      if (flipper.classList.contains("is_face_up")) {
        // 이미 열려 있으면 캐릭터만 갈아끼우고 대기 시간을 연장합니다.
        schedule_float_tarot_auto_back();
        return;
      }

      // 그림이 붙은 뒤 한 프레임 쉬고 뒤집으면 빈 면이 덜 보입니다.
      window.requestAnimationFrame(function on_ready_to_flip_face() {
        try {
          flipper.classList.add("is_face_up");
          schedule_float_tarot_auto_back();
        } catch (error) {
          console.error("타로 비눗방울을 앞면으로 뒤집지 못했습니다.", error);
        }
      });
    } catch (error) {
      console.error("타로 비눗방울 그림을 바꾸지 못했습니다.", error);
    }
  }

  /**
   * 타로 비눗방울을 우주에 두고 떠다니게 합니다.
   * 처음에는 뒷면만 두고, 터치하면 앞면이 열립니다.
   */
  function place_float_tarot() {
    try {
      const float_wrap = document.getElementById("sketch_float_tarot_wrap");
      const card_image = document.getElementById("sketch_float_tarot_card");
      if (!float_wrap || !card_image) {
        return;
      }
      if (float_tarot_raf_id) {
        window.cancelAnimationFrame(float_tarot_raf_id);
        float_tarot_raf_id = 0;
      }
      window.clearTimeout(float_tarot_shine_timer_id);
      float_wrap.classList.remove("is_shine_on");

      float_tarot_pos = pick_random_float_spot(null, float_joy_pos, float_face_pos);
      float_tarot_target = pick_random_float_spot(float_tarot_pos, float_joy_pos, float_face_pos);
      float_tarot_vel = {
        left: random_between(-FLOAT_JOY_MAX_SPEED * 0.35, FLOAT_JOY_MAX_SPEED * 0.35),
        top: random_between(-FLOAT_JOY_MAX_SPEED * 0.35, FLOAT_JOY_MAX_SPEED * 0.35),
      };
      float_tarot_last_time = 0;

      float_wrap.style.width = FLOAT_JOY_SIZE_PX + "px";
      float_wrap.style.height = FLOAT_JOY_SIZE_PX + "px";
      float_wrap.style.transition = "none";
      float_wrap.style.left = float_tarot_pos.left.toFixed(3) + "%";
      float_wrap.style.top = float_tarot_pos.top.toFixed(3) + "%";

      // 뽑기 전에는 뒷면만 보여 줍니다. (터치 시 앞면으로 바뀝니다.)
      set_float_tarot_card_back();

      if (has_reduced_motion()) {
        return;
      }
      schedule_float_tarot_shine(float_wrap, false);
      float_tarot_raf_id = window.requestAnimationFrame(tick_float_tarot);
    } catch (error) {
      console.error("스케치 타로 비눗방울을 배치하지 못했습니다.", error);
    }
  }

  /**
   * 타로 방울 빛 반사를 켰다 끕니다.
   */
  function schedule_float_tarot_shine(float_wrap, is_turn_on) {
    try {
      window.clearTimeout(float_tarot_shine_timer_id);
      if (!float_wrap || has_reduced_motion()) {
        if (float_wrap) {
          float_wrap.classList.remove("is_shine_on");
        }
        return;
      }
      if (is_turn_on) {
        float_wrap.classList.add("is_shine_on");
        const hold_ms = Math.round(random_between(FLOAT_JOY_SHINE_ON_MIN_MS, FLOAT_JOY_SHINE_ON_MAX_MS));
        float_tarot_shine_timer_id = window.setTimeout(function turn_tarot_shine_off() {
          schedule_float_tarot_shine(float_wrap, false);
        }, FLOAT_JOY_SHINE_FADE_MS + hold_ms);
        return;
      }
      float_wrap.classList.remove("is_shine_on");
      const wait_ms = Math.round(random_between(FLOAT_JOY_SHINE_OFF_MIN_MS, FLOAT_JOY_SHINE_OFF_MAX_MS));
      float_tarot_shine_timer_id = window.setTimeout(function turn_tarot_shine_on() {
        schedule_float_tarot_shine(float_wrap, true);
      }, FLOAT_JOY_SHINE_FADE_MS + wait_ms);
    } catch (error) {
      console.error("타로 비눗방울 빛 반사를 맞추지 못했습니다.", error);
    }
  }

  /**
   * 타로 비눗방울을 매 프레임 떠다니게 합니다.
   */
  function tick_float_tarot(timestamp) {
    try {
      const float_wrap = document.getElementById("sketch_float_tarot_wrap");
      if (!float_wrap || has_reduced_motion()) {
        float_tarot_raf_id = 0;
        return;
      }
      if (!float_tarot_last_time) {
        float_tarot_last_time = timestamp;
      }
      const dt_ms = Math.min(32, Math.max(0, timestamp - float_tarot_last_time));
      float_tarot_last_time = timestamp;

      if (float_joy_distance(float_tarot_pos, float_tarot_target) < FLOAT_JOY_RETARGET_DIST) {
        float_tarot_target = pick_random_float_spot(float_tarot_pos, float_joy_pos, float_face_pos);
      }

      const frame_scale = dt_ms / 16.67;
      float_tarot_vel.left += (float_tarot_target.left - float_tarot_pos.left) * FLOAT_JOY_STEER * dt_ms;
      float_tarot_vel.top += (float_tarot_target.top - float_tarot_pos.top) * FLOAT_JOY_STEER * dt_ms;
      float_tarot_vel.left *= Math.pow(FLOAT_JOY_FRICTION, frame_scale);
      float_tarot_vel.top *= Math.pow(FLOAT_JOY_FRICTION, frame_scale);

      const speed = Math.sqrt(
        float_tarot_vel.left * float_tarot_vel.left + float_tarot_vel.top * float_tarot_vel.top
      );
      if (speed > FLOAT_JOY_MAX_SPEED) {
        const scale = FLOAT_JOY_MAX_SPEED / speed;
        float_tarot_vel.left *= scale;
        float_tarot_vel.top *= scale;
      }

      float_tarot_pos.left += float_tarot_vel.left * dt_ms;
      float_tarot_pos.top += float_tarot_vel.top * dt_ms;

      const live_top_min = get_float_joy_live_top_min();
      if (float_tarot_target.top < live_top_min) {
        float_tarot_target.top = live_top_min + random_between(2, 8);
      }
      if (float_tarot_pos.left < FLOAT_JOY_LEFT_MIN) {
        float_tarot_pos.left = FLOAT_JOY_LEFT_MIN;
        float_tarot_vel.left = Math.abs(float_tarot_vel.left) * 0.6;
        float_tarot_target = pick_random_float_spot(float_tarot_pos, float_joy_pos, float_face_pos);
      } else if (float_tarot_pos.left > FLOAT_JOY_LEFT_MAX) {
        float_tarot_pos.left = FLOAT_JOY_LEFT_MAX;
        float_tarot_vel.left = -Math.abs(float_tarot_vel.left) * 0.6;
        float_tarot_target = pick_random_float_spot(float_tarot_pos, float_joy_pos, float_face_pos);
      }
      if (float_tarot_pos.top < live_top_min) {
        float_tarot_pos.top = live_top_min;
        float_tarot_vel.top = Math.abs(float_tarot_vel.top) * 0.6;
        float_tarot_target = pick_random_float_spot(float_tarot_pos, float_joy_pos, float_face_pos);
      } else if (float_tarot_pos.top > FLOAT_JOY_TOP_MAX) {
        float_tarot_pos.top = FLOAT_JOY_TOP_MAX;
        float_tarot_vel.top = -Math.abs(float_tarot_vel.top) * 0.6;
        float_tarot_target = pick_random_float_spot(float_tarot_pos, float_joy_pos, float_face_pos);
      }

      push_float_apart(float_tarot_pos, float_joy_pos);
      push_float_apart(float_tarot_pos, float_face_pos);

      float_wrap.style.left = float_tarot_pos.left.toFixed(3) + "%";
      float_wrap.style.top = float_tarot_pos.top.toFixed(3) + "%";
      float_tarot_raf_id = window.requestAnimationFrame(tick_float_tarot);
    } catch (error) {
      float_tarot_raf_id = 0;
      console.error("스케치 타로 비눗방울 움직임을 이어가지 못했습니다.", error);
    }
  }

  /**
   * 비눗방울 터치 버튼을 한 번만 연결합니다.
   * 누르면 app.js가 오로라의 '새로운 문장 보기'와 같은 길로 문장을 뽑습니다.
   */
  function bind_float_joy_tap() {
    try {
      const hit_button = document.getElementById("sketch_float_joy_hit");
      if (!hit_button || hit_button.dataset.bound === "1") {
        return;
      }
      hit_button.dataset.bound = "1";
      hit_button.addEventListener("click", function on_float_joy_hit_click(event) {
        try {
          if (event) {
            event.preventDefault();
            // 빈 공간 클릭으로 문장이 접히지 않게 막습니다.
            event.stopPropagation();
          }
          if (document.documentElement.dataset.design !== (root.DESIGN_SKETCH || "sketch")) {
            return;
          }
          if (typeof root.on_sketch_bubble_tap === "function") {
            root.on_sketch_bubble_tap();
          }
        } catch (error) {
          console.error("비눗방울 터치를 처리하지 못했습니다. 다시 눌러 주세요.", error);
        }
      });
    } catch (error) {
      console.error("비눗방울 터치 버튼을 연결하지 못했습니다.", error);
    }
  }

  /**
   * 타로 비눗방울 터치를 한 번만 연결합니다.
   * 누르면 app.js가 타로 '오늘의 질문'을 상단에 펼칩니다.
   */
  function bind_float_tarot_tap() {
    try {
      const hit_button = document.getElementById("sketch_float_tarot_hit");
      if (!hit_button || hit_button.dataset.bound === "1") {
        return;
      }
      hit_button.dataset.bound = "1";
      hit_button.addEventListener("click", function on_float_tarot_hit_click(event) {
        try {
          if (event) {
            event.preventDefault();
            event.stopPropagation();
          }
          if (document.documentElement.dataset.design !== (root.DESIGN_SKETCH || "sketch")) {
            return;
          }
          if (typeof root.on_sketch_tarot_bubble_tap === "function") {
            root.on_sketch_tarot_bubble_tap();
          }
        } catch (error) {
          console.error("타로 비눗방울 터치를 처리하지 못했습니다. 다시 눌러 주세요.", error);
        }
      });
    } catch (error) {
      console.error("타로 비눗방울 터치 버튼을 연결하지 못했습니다.", error);
    }
  }

  /**
   * 얼굴찾기(렌즈) 비눗방울을 우주에 두고 떠다니게 합니다.
   */
  function place_float_face() {
    try {
      const float_wrap = document.getElementById("sketch_float_face_wrap");
      if (!float_wrap) {
        return;
      }
      if (float_face_raf_id) {
        window.cancelAnimationFrame(float_face_raf_id);
        float_face_raf_id = 0;
      }
      window.clearTimeout(float_face_shine_timer_id);
      float_wrap.classList.remove("is_shine_on");

      float_face_pos = pick_random_float_spot(null, float_joy_pos, float_tarot_pos);
      float_face_target = pick_random_float_spot(float_face_pos, float_joy_pos, float_tarot_pos);
      float_face_vel = {
        left: random_between(-FLOAT_JOY_MAX_SPEED * 0.35, FLOAT_JOY_MAX_SPEED * 0.35),
        top: random_between(-FLOAT_JOY_MAX_SPEED * 0.35, FLOAT_JOY_MAX_SPEED * 0.35),
      };
      float_face_last_time = 0;

      float_wrap.style.width = FLOAT_JOY_SIZE_PX + "px";
      float_wrap.style.height = FLOAT_JOY_SIZE_PX + "px";
      float_wrap.style.transition = "none";
      float_wrap.style.left = float_face_pos.left.toFixed(3) + "%";
      float_wrap.style.top = float_face_pos.top.toFixed(3) + "%";

      if (has_reduced_motion()) {
        return;
      }
      schedule_float_face_shine(float_wrap, false);
      float_face_raf_id = window.requestAnimationFrame(tick_float_face);
    } catch (error) {
      console.error("스케치 얼굴찾기 비눗방울을 배치하지 못했습니다.", error);
    }
  }

  /**
   * 렌즈 방울 빛 반사를 켰다 끕니다.
   */
  function schedule_float_face_shine(float_wrap, is_turn_on) {
    try {
      window.clearTimeout(float_face_shine_timer_id);
      if (!float_wrap || has_reduced_motion()) {
        if (float_wrap) {
          float_wrap.classList.remove("is_shine_on");
        }
        return;
      }
      if (is_turn_on) {
        float_wrap.classList.add("is_shine_on");
        const hold_ms = Math.round(random_between(FLOAT_JOY_SHINE_ON_MIN_MS, FLOAT_JOY_SHINE_ON_MAX_MS));
        float_face_shine_timer_id = window.setTimeout(function turn_face_shine_off() {
          schedule_float_face_shine(float_wrap, false);
        }, FLOAT_JOY_SHINE_FADE_MS + hold_ms);
        return;
      }
      float_wrap.classList.remove("is_shine_on");
      const wait_ms = Math.round(random_between(FLOAT_JOY_SHINE_OFF_MIN_MS, FLOAT_JOY_SHINE_OFF_MAX_MS));
      float_face_shine_timer_id = window.setTimeout(function turn_face_shine_on() {
        schedule_float_face_shine(float_wrap, true);
      }, FLOAT_JOY_SHINE_FADE_MS + wait_ms);
    } catch (error) {
      console.error("얼굴찾기 비눗방울 빛 반사를 맞추지 못했습니다.", error);
    }
  }

  /**
   * 렌즈 비눗방울을 매 프레임 떠다니게 합니다.
   */
  function tick_float_face(timestamp) {
    try {
      const float_wrap = document.getElementById("sketch_float_face_wrap");
      if (!float_wrap || has_reduced_motion()) {
        float_face_raf_id = 0;
        return;
      }
      if (!float_face_last_time) {
        float_face_last_time = timestamp;
      }
      const dt_ms = Math.min(32, Math.max(0, timestamp - float_face_last_time));
      float_face_last_time = timestamp;

      if (float_joy_distance(float_face_pos, float_face_target) < FLOAT_JOY_RETARGET_DIST) {
        float_face_target = pick_random_float_spot(float_face_pos, float_joy_pos, float_tarot_pos);
      }

      const frame_scale = dt_ms / 16.67;
      float_face_vel.left += (float_face_target.left - float_face_pos.left) * FLOAT_JOY_STEER * dt_ms;
      float_face_vel.top += (float_face_target.top - float_face_pos.top) * FLOAT_JOY_STEER * dt_ms;
      float_face_vel.left *= Math.pow(FLOAT_JOY_FRICTION, frame_scale);
      float_face_vel.top *= Math.pow(FLOAT_JOY_FRICTION, frame_scale);

      const speed = Math.sqrt(
        float_face_vel.left * float_face_vel.left + float_face_vel.top * float_face_vel.top
      );
      if (speed > FLOAT_JOY_MAX_SPEED) {
        const scale = FLOAT_JOY_MAX_SPEED / speed;
        float_face_vel.left *= scale;
        float_face_vel.top *= scale;
      }

      float_face_pos.left += float_face_vel.left * dt_ms;
      float_face_pos.top += float_face_vel.top * dt_ms;

      const live_top_min = get_float_joy_live_top_min();
      if (float_face_target.top < live_top_min) {
        float_face_target.top = live_top_min + random_between(2, 8);
      }
      if (float_face_pos.left < FLOAT_JOY_LEFT_MIN) {
        float_face_pos.left = FLOAT_JOY_LEFT_MIN;
        float_face_vel.left = Math.abs(float_face_vel.left) * 0.6;
        float_face_target = pick_random_float_spot(float_face_pos, float_joy_pos, float_tarot_pos);
      } else if (float_face_pos.left > FLOAT_JOY_LEFT_MAX) {
        float_face_pos.left = FLOAT_JOY_LEFT_MAX;
        float_face_vel.left = -Math.abs(float_face_vel.left) * 0.6;
        float_face_target = pick_random_float_spot(float_face_pos, float_joy_pos, float_tarot_pos);
      }
      if (float_face_pos.top < live_top_min) {
        float_face_pos.top = live_top_min;
        float_face_vel.top = Math.abs(float_face_vel.top) * 0.6;
        float_face_target = pick_random_float_spot(float_face_pos, float_joy_pos, float_tarot_pos);
      } else if (float_face_pos.top > FLOAT_JOY_TOP_MAX) {
        float_face_pos.top = FLOAT_JOY_TOP_MAX;
        float_face_vel.top = -Math.abs(float_face_vel.top) * 0.6;
        float_face_target = pick_random_float_spot(float_face_pos, float_joy_pos, float_tarot_pos);
      }

      push_float_apart(float_face_pos, float_joy_pos);
      push_float_apart(float_face_pos, float_tarot_pos);

      float_wrap.style.left = float_face_pos.left.toFixed(3) + "%";
      float_wrap.style.top = float_face_pos.top.toFixed(3) + "%";
      float_face_raf_id = window.requestAnimationFrame(tick_float_face);
    } catch (error) {
      float_face_raf_id = 0;
      console.error("스케치 얼굴찾기 비눗방울 움직임을 이어가지 못했습니다.", error);
    }
  }

  /**
   * 렌즈 비눗방울 터치를 한 번만 연결합니다.
   * 누르면 오로라와 같은 얼굴 촬영 창을 엽니다.
   */
  function bind_float_face_tap() {
    try {
      const hit_button = document.getElementById("sketch_float_face_hit");
      if (!hit_button || hit_button.dataset.bound === "1") {
        return;
      }
      hit_button.dataset.bound = "1";
      hit_button.addEventListener("click", function on_float_face_hit_click(event) {
        try {
          if (event) {
            event.preventDefault();
            event.stopPropagation();
          }
          if (document.documentElement.dataset.design !== (root.DESIGN_SKETCH || "sketch")) {
            return;
          }
          if (typeof root.on_sketch_face_bubble_tap === "function") {
            root.on_sketch_face_bubble_tap();
          }
        } catch (error) {
          console.error("얼굴찾기 비눗방울 터치를 처리하지 못했습니다. 다시 눌러 주세요.", error);
        }
      });
    } catch (error) {
      console.error("얼굴찾기 비눗방울 터치 버튼을 연결하지 못했습니다.", error);
    }
  }

  // 접힌 문장 비눗방울(작은 방울) 설정입니다.
  const QUOTE_BUBBLE_SIZE_PX = 26;
  const QUOTE_BUBBLE_MAX = 30;
  /* 상단↔하단 물방울 이동 시간(ms). 조금 더 느리게 오르내립니다. */
  const QUOTE_BUBBLE_FLY_MS = 1900;
  /* 20개를 펼칠 수 있도록 하단 띠를 조금 넓힙니다. */
  const QUOTE_BUBBLE_TOP_MIN = 64;
  const QUOTE_BUBBLE_TOP_MAX = 84;
  const QUOTE_BUBBLE_LEFT_MIN = 8;
  const QUOTE_BUBBLE_LEFT_MAX = 92;
  /* 두 원 중심 거리 기준: 겹침 비율 = (지름 - 거리) / 지름. 30% 이상이면 밀어냅니다. */
  const QUOTE_BUBBLE_OVERLAP_LIMIT = 0.3;
  const QUOTE_BUBBLE_SPOT_TRIES = 32;
  /* 밀어내기 세기·프레임당 최대 이동(px). 값이 클수록 멀리·빠르게 벌어집니다. */
  const QUOTE_BUBBLE_SEP_STRENGTH = 0.14;
  const QUOTE_BUBBLE_SEP_MAX_PUSH_PX = 0.55;
  const quote_bubble_nodes = [];
  let quote_bubble_sep_frame = 0;
  let is_quote_bubble_sep_running = false;

  /**
   * 문장 비눗방울을 담는 레이어를 가져옵니다.
   */
  function get_quote_bubble_layer() {
    return document.getElementById("sketch_quote_bubbles");
  }

  /**
   * 겹침 30% 미만이 되려면 필요한 최소 중심 거리(px)입니다.
   */
  function quote_bubble_min_distance_px() {
    return QUOTE_BUBBLE_SIZE_PX * (1 - QUOTE_BUBBLE_OVERLAP_LIMIT);
  }

  /**
   * 방울 자리(%)를 허용 범위 안으로 가둡니다.
   */
  function clamp_quote_bubble_spot(spot) {
    return {
      left: Math.max(QUOTE_BUBBLE_LEFT_MIN, Math.min(QUOTE_BUBBLE_LEFT_MAX, spot.left)),
      top: Math.max(QUOTE_BUBBLE_TOP_MIN, Math.min(QUOTE_BUBBLE_TOP_MAX, spot.top)),
    };
  }

  /**
   * 프레임 안 % 좌표를 화면(viewport) 픽셀로 바꿉니다.
   */
  function quote_spot_to_viewport(spot) {
    const layer = get_quote_bubble_layer();
    if (!layer || !spot) {
      return { left: window.innerWidth * 0.5, top: window.innerHeight * 0.75 };
    }
    const rect = layer.getBoundingClientRect();
    return {
      left: rect.left + (rect.width * spot.left) / 100,
      top: rect.top + (rect.height * spot.top) / 100,
    };
  }

  /**
   * 떠 있는 방울인지 확인합니다. (날아가는·올라가는 중은 제외)
   */
  function is_quote_bubble_floating(bubble) {
    return Boolean(
      bubble
      && bubble.parentNode
      && bubble.classList.contains("is_floating")
      && !bubble.classList.contains("is_flying")
      && !bubble.classList.contains("is_rising")
      && bubble.dataset.isRising !== "1"
    );
  }

  /**
   * 떠 있는 방울의 style left/top(%)만 읽습니다.
   * (떠다니는 CSS 애니의 transform은 빼고 계산해, 과도한 밀어내기를 막습니다.)
   */
  function list_floating_quote_spots() {
    const spots = [];
    for (let i = 0; i < quote_bubble_nodes.length; i += 1) {
      const bubble = quote_bubble_nodes[i];
      if (!is_quote_bubble_floating(bubble)) {
        continue;
      }
      const left = parseFloat(bubble.style.left);
      const top = parseFloat(bubble.style.top);
      if (!Number.isFinite(left) || !Number.isFinite(top)) {
        continue;
      }
      spots.push({ bubble: bubble, left: left, top: top });
    }
    return spots;
  }

  /**
   * 하단 근처에서 다른 방울과 30% 이상 겹치지 않는 자리(%)를 고릅니다.
   */
  function pick_quote_bubble_spot() {
    const min_distance = quote_bubble_min_distance_px();
    const existing = list_floating_quote_spots();
    let best_spot = null;
    let best_score = -1;

    for (let try_count = 0; try_count < QUOTE_BUBBLE_SPOT_TRIES; try_count += 1) {
      const spot = clamp_quote_bubble_spot({
        left: random_between(QUOTE_BUBBLE_LEFT_MIN, QUOTE_BUBBLE_LEFT_MAX),
        top: random_between(QUOTE_BUBBLE_TOP_MIN, QUOTE_BUBBLE_TOP_MAX),
      });
      const point = quote_spot_to_viewport(spot);
      let nearest = Number.POSITIVE_INFINITY;
      let is_clear = true;
      for (let i = 0; i < existing.length; i += 1) {
        const other_point = quote_spot_to_viewport(existing[i]);
        const distance = Math.hypot(point.left - other_point.left, point.top - other_point.top);
        if (distance < nearest) {
          nearest = distance;
        }
        if (distance < min_distance) {
          is_clear = false;
        }
      }
      const score = existing.length ? nearest : 9999;
      if (score > best_score) {
        best_score = score;
        best_spot = spot;
      }
      if (is_clear) {
        return spot;
      }
    }

    return best_spot || clamp_quote_bubble_spot({ left: 50, top: 74 });
  }

  /**
   * 30% 이상 겹친 떠 있는 방울들을 서로 천천히 밀어냅니다.
   */
  function separate_floating_quote_bubbles() {
    try {
      const layer = get_quote_bubble_layer();
      if (!layer) {
        return;
      }
      const layer_rect = layer.getBoundingClientRect();
      if (layer_rect.width < 1 || layer_rect.height < 1) {
        return;
      }

      const spots = list_floating_quote_spots();
      if (spots.length < 2) {
        return;
      }

      // style % → 픽셀 중심으로 바꿔 거리를 잽니다. (떠다님 애니 흔들림은 무시)
      const centers = spots.map(function to_center(spot) {
        return {
          bubble: spot.bubble,
          left: spot.left,
          top: spot.top,
          x: layer_rect.left + (layer_rect.width * spot.left) / 100,
          y: layer_rect.top + (layer_rect.height * spot.top) / 100,
        };
      });

      const min_distance = quote_bubble_min_distance_px();
      const pushes = centers.map(function zero_push() {
        return { x: 0, y: 0 };
      });

      for (let i = 0; i < centers.length; i += 1) {
        for (let j = i + 1; j < centers.length; j += 1) {
          let dx = centers[j].x - centers[i].x;
          let dy = centers[j].y - centers[i].y;
          let distance = Math.hypot(dx, dy);
          // 완전히 겹치면 임의 방향으로 밀어낼 축을 만듭니다.
          if (distance < 0.001) {
            const angle = random_between(0, Math.PI * 2);
            dx = Math.cos(angle);
            dy = Math.sin(angle);
            distance = 0.001;
          }
          const overlap_ratio = (QUOTE_BUBBLE_SIZE_PX - distance) / QUOTE_BUBBLE_SIZE_PX;
          if (overlap_ratio < QUOTE_BUBBLE_OVERLAP_LIMIT) {
            continue;
          }
          // 부족한 거리의 일부만, 프레임당 최대치로 잘라 천천히 밀어냅니다.
          let need = (min_distance - distance) * QUOTE_BUBBLE_SEP_STRENGTH;
          need = Math.min(need, QUOTE_BUBBLE_SEP_MAX_PUSH_PX * 2);
          const nx = dx / distance;
          const ny = dy / distance;
          pushes[i].x -= (nx * need) / 2;
          pushes[i].y -= (ny * need) / 2;
          pushes[j].x += (nx * need) / 2;
          pushes[j].y += (ny * need) / 2;
        }
      }

      for (let i = 0; i < centers.length; i += 1) {
        const push = pushes[i];
        if (Math.abs(push.x) < 0.02 && Math.abs(push.y) < 0.02) {
          continue;
        }
        const next_x = centers[i].x + push.x;
        const next_y = centers[i].y + push.y;
        const spot = clamp_quote_bubble_spot({
          left: ((next_x - layer_rect.left) / layer_rect.width) * 100,
          top: ((next_y - layer_rect.top) / layer_rect.height) * 100,
        });
        centers[i].bubble.style.left = spot.left.toFixed(2) + "%";
        centers[i].bubble.style.top = spot.top.toFixed(2) + "%";
      }
    } catch (error) {
      console.error("물방울을 서로 밀어내지 못했습니다.", error);
    }
  }

  /**
   * 떠 있는 방울이 있는 동안 겹침 밀어내기 루프를 돌립니다.
   */
  function tick_quote_bubble_separation() {
    try {
      if (document.documentElement.dataset.design !== (root.DESIGN_SKETCH || "sketch")) {
        is_quote_bubble_sep_running = false;
        quote_bubble_sep_frame = 0;
        return;
      }
      const has_floating = list_floating_quote_spots().length > 0;
      if (!has_floating) {
        is_quote_bubble_sep_running = false;
        quote_bubble_sep_frame = 0;
        return;
      }
      separate_floating_quote_bubbles();
      quote_bubble_sep_frame = window.requestAnimationFrame(tick_quote_bubble_separation);
    } catch (error) {
      console.error("물방울 밀어내기 루프에 실패했습니다.", error);
      is_quote_bubble_sep_running = false;
      quote_bubble_sep_frame = 0;
    }
  }

  /**
   * 밀어내기 루프가 꺼져 있으면 다시 켭니다.
   */
  function ensure_quote_bubble_separation_loop() {
    if (is_quote_bubble_sep_running || has_reduced_motion()) {
      // 움직임 줄이기면 한 번만 밀어 자리를 맞춥니다.
      if (has_reduced_motion()) {
        separate_floating_quote_bubbles();
      }
      return;
    }
    is_quote_bubble_sep_running = true;
    quote_bubble_sep_frame = window.requestAnimationFrame(tick_quote_bubble_separation);
  }

  /**
   * 밀어내기 루프를 멈춥니다.
   */
  function stop_quote_bubble_separation_loop() {
    is_quote_bubble_sep_running = false;
    if (quote_bubble_sep_frame) {
      window.cancelAnimationFrame(quote_bubble_sep_frame);
      quote_bubble_sep_frame = 0;
    }
  }

  /**
   * 오래된 문장 방울을 제거해 개수를 제한합니다.
   */
  function trim_quote_bubbles() {
    while (quote_bubble_nodes.length > QUOTE_BUBBLE_MAX) {
      const old_bubble = quote_bubble_nodes.shift();
      if (old_bubble && old_bubble.parentNode) {
        old_bubble.parentNode.removeChild(old_bubble);
      }
    }
  }

  /**
   * 문장 방울을 모두 지웁니다.
   */
  function clear_sketch_quote_bubbles() {
    try {
      stop_quote_bubble_separation_loop();
      for (let i = 0; i < quote_bubble_nodes.length; i += 1) {
        const bubble = quote_bubble_nodes[i];
        if (bubble && bubble.parentNode) {
          bubble.parentNode.removeChild(bubble);
        }
      }
      quote_bubble_nodes.length = 0;
      const layer = get_quote_bubble_layer();
      if (layer) {
        layer.innerHTML = "";
      }
    } catch (error) {
      console.error("문장 비눗방울을 비우지 못했습니다.", error);
    }
  }

  /**
   * 스케치를 떠날 때: 날아가는 방울을 레이어에 정착시켜 다른 화면에 남지 않게 하고,
   * 방울 자체는 지우지 않아 다시 스케치로 오면 그대로 보이게 합니다.
   */
  function stash_sketch_quote_bubbles_for_leave() {
    try {
      stop_quote_bubble_separation_loop();
      const layer = get_quote_bubble_layer();
      if (!layer) {
        return;
      }
      for (let i = 0; i < quote_bubble_nodes.length; i += 1) {
        const bubble = quote_bubble_nodes[i];
        if (!bubble) {
          continue;
        }
        const is_in_flight = bubble.classList.contains("is_flying")
          || bubble.classList.contains("is_rising")
          || bubble.dataset.isRising === "1"
          || (bubble.parentNode && bubble.parentNode !== layer);
        if (!is_in_flight) {
          continue;
        }
        // 비행 중이면 하단 띠 안 아무 자리에 바로 내려놓습니다.
        const spot = clamp_quote_bubble_spot({
          left: parseFloat(bubble.style.left) || random_between(QUOTE_BUBBLE_LEFT_MIN, QUOTE_BUBBLE_LEFT_MAX),
          top: parseFloat(bubble.style.top) || random_between(QUOTE_BUBBLE_TOP_MIN, QUOTE_BUBBLE_TOP_MAX),
        });
        // fixed left/top(px)로 날던 방울은 % 자리가 아니므로 새로 고릅니다.
        const settle_spot = bubble.style.position === "fixed"
          ? pick_quote_bubble_spot()
          : spot;
        bubble.dataset.isRising = "";
        bubble.classList.remove("is_flying", "is_rising");
        bubble.classList.add("is_floating");
        bubble.style.animation = "";
        bubble.style.transition = "none";
        bubble.style.opacity = "1";
        bubble.style.position = "absolute";
        bubble.style.transform = "translate(-50%, -50%)";
        bubble.style.width = QUOTE_BUBBLE_SIZE_PX + "px";
        bubble.style.height = QUOTE_BUBBLE_SIZE_PX + "px";
        bubble.style.borderRadius = "50%";
        bubble.style.left = settle_spot.left + "%";
        bubble.style.top = settle_spot.top + "%";
        bubble.style.setProperty("--quote_float_dur", random_between(7, 11).toFixed(1) + "s");
        bubble.style.setProperty("--quote_float_delay", random_between(0, 2).toFixed(2) + "s");
        layer.appendChild(bubble);
      }
      // 정착 직후 겹치면 자리만 한 번 맞춥니다. (루프는 스케치 복귀 때 다시 켭니다.)
      separate_floating_quote_bubbles();
    } catch (error) {
      console.error("문장 비눗방울을 잠시 보관하지 못했습니다.", error);
    }
  }

  /**
   * 스케치로 돌아왔을 때 하단 방울 밀어내기 루프를 다시 켭니다.
   */
  function resume_sketch_quote_bubbles() {
    try {
      if (!quote_bubble_nodes.length) {
        return;
      }
      ensure_quote_bubble_separation_loop();
    } catch (error) {
      console.error("문장 비눗방울을 다시 켜지 못했습니다.", error);
    }
  }

  /**
   * 타로 질문 방울 안에는 초승달만 크게 자른 그림을 넣습니다.
   * (moon.png 전체는 카드 크기라 작은 원에선 달이 안 보입니다.)
   */
  function build_tarot_quote_bubble_face() {
    const face = document.createElement("span");
    face.className = "sketch_quote_tarot_face";
    face.setAttribute("aria-hidden", "true");

    const moon = document.createElement("img");
    moon.className = "sketch_quote_tarot_moon";
    moon.src = "images/tarot/moon_crescent_bubble.png?v=20261214a";
    moon.alt = "";
    moon.draggable = false;
    moon.decoding = "async";

    face.appendChild(moon);
    return face;
  }

  /**
   * 상단 문장을 작은 비눗방울로 만들어 하단으로 보내 조용히 띄웁니다.
   * from_rect: 문장 카드의 getBoundingClientRect() 결과
   * options.is_tarot_question: 타로 질문이면 방울에 초승달 타로 뒷면을 넣습니다.
   */
  function spawn_sketch_quote_bubble(lead_text, from_rect, options) {
    try {
      const text = String(lead_text || "").trim();
      const layer = get_quote_bubble_layer();
      if (!text || !layer) {
        return;
      }
      const is_tarot_question = Boolean(options && options.is_tarot_question);

      const spot = pick_quote_bubble_spot();
      const end_point = quote_spot_to_viewport(spot);
      const start_left = from_rect
        ? from_rect.left + from_rect.width / 2
        : end_point.left;
      const start_top = from_rect
        ? from_rect.top + from_rect.height / 2
        : end_point.top;
      const start_size = from_rect
        ? Math.max(36, Math.min(96, Math.min(from_rect.width, from_rect.height) * 0.35))
        : QUOTE_BUBBLE_SIZE_PX;

      const bubble = document.createElement("button");
      bubble.type = "button";
      bubble.className = "sketch_quote_bubble is_flying";
      bubble.dataset.leadText = text;
      bubble.setAttribute(
        "aria-label",
        is_tarot_question ? "저장된 타로 질문 보기" : "저장된 문장 보기"
      );
      bubble.style.left = start_left + "px";
      bubble.style.top = start_top + "px";
      bubble.style.width = start_size + "px";
      bubble.style.height = start_size + "px";
      bubble.style.position = "fixed";
      bubble.style.transform = "translate(-50%, -50%)";
      bubble.style.transition = "none";
      // 만들 당시 감정 색을 방울에 고정합니다. 이후 감정을 바꿔도 이 방울 색은 유지됩니다.
      const bubble_mood_id = float_mood_id || read_selected_mood_id() || "joy";
      const bubble_palette = RIM_MOOD_COLORS[bubble_mood_id] || RIM_MOOD_COLORS.joy;
      bubble.dataset.moodId = bubble_mood_id;
      bubble.style.setProperty("--sketch_title_tint", bubble_palette.title_tint);
      bubble.style.setProperty("--sketch_title_glow", bubble_palette.title_glow);

      // 타로 질문 방울: 타로 카드 뒷면 위에 초승달을 올립니다.
      if (is_tarot_question) {
        bubble.classList.add("is_tarot_quote");
        bubble.dataset.isTarotQuestion = "1";
        bubble.appendChild(build_tarot_quote_bubble_face());
      }

      bubble.addEventListener("click", function on_quote_bubble_click(event) {
        try {
          if (event) {
            event.preventDefault();
            event.stopPropagation();
          }
          if (document.documentElement.dataset.design !== (root.DESIGN_SKETCH || "sketch")) {
            return;
          }
          // 이미 위로 올라가는 중이면 중복 터치를 무시합니다.
          if (bubble.dataset.isRising === "1" || bubble.classList.contains("is_rising")) {
            return;
          }
          if (typeof root.on_sketch_quote_bubble_open === "function") {
            root.on_sketch_quote_bubble_open(bubble.dataset.leadText || text, bubble);
          }
        } catch (error) {
          console.error("문장 비눗방울을 열지 못했습니다. 다시 눌러 주세요.", error);
        }
      });

      document.body.appendChild(bubble);
      quote_bubble_nodes.push(bubble);
      trim_quote_bubbles();

      // 움직임 줄이기면 바로 하단 자리에 둡니다.
      if (has_reduced_motion()) {
        bubble.classList.remove("is_flying");
        bubble.classList.add("is_floating");
        bubble.style.position = "absolute";
        bubble.style.left = spot.left + "%";
        bubble.style.top = spot.top + "%";
        bubble.style.width = QUOTE_BUBBLE_SIZE_PX + "px";
        bubble.style.height = QUOTE_BUBBLE_SIZE_PX + "px";
        bubble.style.transition = "";
        bubble.style.setProperty("--quote_float_dur", random_between(7, 11).toFixed(1) + "s");
        bubble.style.setProperty("--quote_float_delay", random_between(0, 2).toFixed(2) + "s");
        layer.appendChild(bubble);
        ensure_quote_bubble_separation_loop();
        return;
      }

      void bubble.offsetWidth;
      bubble.style.transition =
        "left " + QUOTE_BUBBLE_FLY_MS + "ms cubic-bezier(0.22, 0.7, 0.2, 1), " +
        "top " + QUOTE_BUBBLE_FLY_MS + "ms cubic-bezier(0.22, 0.7, 0.2, 1), " +
        "width " + QUOTE_BUBBLE_FLY_MS + "ms ease, " +
        "height " + QUOTE_BUBBLE_FLY_MS + "ms ease";
      bubble.style.left = end_point.left + "px";
      bubble.style.top = end_point.top + "px";
      bubble.style.width = QUOTE_BUBBLE_SIZE_PX + "px";
      bubble.style.height = QUOTE_BUBBLE_SIZE_PX + "px";

      window.setTimeout(function settle_quote_bubble() {
        try {
          if (!bubble.parentNode) {
            return;
          }
          bubble.classList.remove("is_flying");
          bubble.classList.add("is_floating");
          bubble.style.transition = "none";
          bubble.style.position = "absolute";
          bubble.style.left = spot.left + "%";
          bubble.style.top = spot.top + "%";
          bubble.style.width = QUOTE_BUBBLE_SIZE_PX + "px";
          bubble.style.height = QUOTE_BUBBLE_SIZE_PX + "px";
          bubble.style.setProperty("--quote_float_dur", random_between(7, 11).toFixed(1) + "s");
          bubble.style.setProperty("--quote_float_delay", random_between(0, 2).toFixed(2) + "s");
          layer.appendChild(bubble);
          // 착지 직후 겹치면 서로 밀어내기 시작합니다.
          ensure_quote_bubble_separation_loop();
        } catch (error) {
          console.error("문장 비눗방울을 정착시키지 못했습니다.", error);
        }
      }, QUOTE_BUBBLE_FLY_MS + 30);
    } catch (error) {
      console.error("문장 비눗방울을 만들지 못했습니다.", error);
    }
  }

  /**
   * 문장 방울 하나를 화면에서 제거합니다.
   */
  function remove_sketch_quote_bubble(bubble) {
    try {
      if (!bubble) {
        return;
      }
      const index = quote_bubble_nodes.indexOf(bubble);
      if (index >= 0) {
        quote_bubble_nodes.splice(index, 1);
      }
      if (bubble.parentNode) {
        bubble.parentNode.removeChild(bubble);
      }
    } catch (error) {
      console.error("문장 비눗방울을 제거하지 못했습니다.", error);
    }
  }

  /**
   * 0~1 값을 끝에서 느려지는 곡선으로 바꿉니다. (자연스러운 감속)
   */
  function ease_out_cubic(t) {
    const clamped = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - clamped, 3);
  }

  /**
   * 이차 베지어 곡선 위의 한 점입니다. (시작·제어·끝)
   */
  function quadratic_bezier(start, control, end, t) {
    const u = 1 - t;
    return (u * u * start) + (2 * u * t * control) + (t * t * end);
  }

  /**
   * 하단 물방울을 원형 그대로 곡선으로 올려 보냅니다.
   * 도착하는 순간 물방울을 치우고, 바로 문장 연출을 시작합니다. (터짐 없음)
   * to_rect: 목표 영역의 getBoundingClientRect() 형태
   * on_done: 도착과 동시에 문장을 펼칠 때 호출
   */
  function fly_sketch_quote_bubble_to_top(bubble, to_rect, on_done) {
    const finish = function finish_fly() {
      try {
        if (typeof on_done === "function") {
          on_done();
        }
      } catch (error) {
        console.error("물방울을 문장으로 펼치지 못했습니다.", error);
      }
    };

    /**
     * 도착(또는 실패) 시 물방울을 지우고 문장을 바로 엽니다.
     */
    const arrive_and_open = function arrive_and_open() {
      try {
        if (bubble && bubble.parentNode) {
          bubble.parentNode.removeChild(bubble);
        }
      } catch (remove_error) {
        console.error("도착한 물방울을 지우지 못했습니다.", remove_error);
      }
      finish();
    };

    try {
      if (!bubble) {
        finish();
        return;
      }

      // 목록에서 빼 두어 다른 정리 로직과 겹치지 않게 합니다.
      const index = quote_bubble_nodes.indexOf(bubble);
      if (index >= 0) {
        quote_bubble_nodes.splice(index, 1);
      }

      if (has_reduced_motion() || !to_rect) {
        arrive_and_open();
        return;
      }

      const from = bubble.getBoundingClientRect();
      const start_left = from.left + from.width / 2;
      const start_top = from.top + from.height / 2;
      const end_left = to_rect.left + to_rect.width / 2;
      const end_top = to_rect.top + Math.min(Math.max(to_rect.height, 24), 56) / 2;
      // 옆으로 크게 휘는 포물선 제어점(비눗방울이 크게 둥실 떠오르는 느낌).
      const side_nudge = (start_left <= end_left ? -1 : 1) * random_between(90, 160);
      const control_left = ((start_left + end_left) / 2) + side_nudge;
      const control_top = start_top + (end_top - start_top) * 0.32;
      const bubble_size = QUOTE_BUBBLE_SIZE_PX;

      bubble.dataset.isRising = "1";
      bubble.classList.remove("is_floating");
      bubble.classList.add("is_flying", "is_rising");
      bubble.style.animation = "none";
      bubble.style.position = "fixed";
      bubble.style.left = start_left + "px";
      bubble.style.top = start_top + "px";
      bubble.style.width = bubble_size + "px";
      bubble.style.height = bubble_size + "px";
      bubble.style.borderRadius = "50%";
      bubble.style.transform = "translate(-50%, -50%) scale(1)";
      bubble.style.transition = "none";
      bubble.style.pointerEvents = "none";
      bubble.style.zIndex = "62";
      bubble.style.opacity = "1";
      document.body.appendChild(bubble);

      const fly_ms = QUOTE_BUBBLE_FLY_MS;
      const start_time = performance.now();
      let frame_id = 0;

      /**
       * 매 프레임 곡선 위를 따라가고, 도착하면 곧바로 문장을 엽니다.
       */
      const tick_rise = function tick_rise(now) {
        try {
          if (!bubble.parentNode || bubble.dataset.isRising !== "1") {
            return;
          }
          const raw_t = Math.min(1, (now - start_time) / fly_ms);
          // 올라가는 동안 서서히 투명해지고, 도착 시점에는 완전히 사라집니다.
          const fade = Math.max(0, 1 - raw_t);
          if (raw_t >= 1) {
            bubble.style.left = end_left + "px";
            bubble.style.top = end_top + "px";
            bubble.style.transform = "translate(-50%, -50%) scale(1)";
            bubble.style.opacity = "0";
            // 도착 = 문장 등장. 물방울은 이미 보이지 않습니다.
            arrive_and_open();
            return;
          }
          const t = ease_out_cubic(raw_t);
          const x = quadratic_bezier(start_left, control_left, end_left, t);
          const y = quadratic_bezier(start_top, control_top, end_top, t);
          bubble.style.left = x + "px";
          bubble.style.top = y + "px";
          bubble.style.transform = "translate(-50%, -50%) scale(1)";
          bubble.style.opacity = fade.toFixed(3);
          frame_id = window.requestAnimationFrame(tick_rise);
        } catch (tick_error) {
          console.error("물방울 상승 프레임을 그리지 못했습니다.", tick_error);
          if (frame_id) {
            window.cancelAnimationFrame(frame_id);
          }
          arrive_and_open();
        }
      };

      frame_id = window.requestAnimationFrame(tick_rise);
    } catch (error) {
      console.error("물방울을 위로 올리지 못했습니다. 문장만 바로 보여 줍니다.", error);
      arrive_and_open();
    }
  }

  // 다른 모듈(js/design.js)에서 호출해도 오류가 나지 않도록 빈 함수를 유지합니다.
  root.prepare_sketch_arrival = function prepare_sketch_arrival() {};
  root.cancel_sketch_arrival = function cancel_sketch_arrival() {};
  // 하단 감정 버튼을 누르면 app.js가 이 함수로 비눗방울 캐릭터를 바꿉니다.
  root.set_sketch_float_mood = set_sketch_float_mood;
  root.spawn_sketch_quote_bubble = spawn_sketch_quote_bubble;
  root.clear_sketch_quote_bubbles = clear_sketch_quote_bubbles;
  root.stash_sketch_quote_bubbles_for_leave = stash_sketch_quote_bubbles_for_leave;
  root.resume_sketch_quote_bubbles = resume_sketch_quote_bubbles;
  root.remove_sketch_quote_bubble = remove_sketch_quote_bubble;
  root.fly_sketch_quote_bubble_to_top = fly_sketch_quote_bubble_to_top;
  /* 중앙 환영(타로·오로라) 타이머·토큰 */
  let sketch_tarot_vision_timer_id = 0;
  let sketch_tarot_vision_token = 0;
  let sketch_aurora_vision_timer_id = 0;
  let sketch_aurora_vision_token = 0;
  /* CSS sketchCenterVisionSoft 길이와 맞춥니다. (사라짐만 2배 빠르게 → 5.3초) */
  const SKETCH_VISION_PLAY_MS = 5300;
  const SKETCH_VISION_REDUCED_MS = 2040;

  /**
   * 중앙 환영 칸 하나를 숨기고 비웁니다.
   */
  function hide_center_vision_el(vision_id, image_id) {
    const vision = document.getElementById(vision_id);
    const image = document.getElementById(image_id);
    if (vision) {
      vision.hidden = true;
      vision.classList.remove("is_playing");
      vision.setAttribute("aria-hidden", "true");
    }
    if (image) {
      image.removeAttribute("src");
      image.alt = "";
    }
  }

  function clear_sketch_tarot_vision() {
    try {
      window.clearTimeout(sketch_tarot_vision_timer_id);
      sketch_tarot_vision_timer_id = 0;
      sketch_tarot_vision_token += 1;
      hide_center_vision_el("sketch_tarot_vision", "sketch_tarot_vision_image");
    } catch (error) {
      console.error("타로 환영을 지우지 못했습니다.", error);
    }
  }

  function clear_sketch_aurora_vision() {
    try {
      window.clearTimeout(sketch_aurora_vision_timer_id);
      sketch_aurora_vision_timer_id = 0;
      sketch_aurora_vision_token += 1;
      hide_center_vision_el("sketch_aurora_vision", "sketch_aurora_vision_image");
    } catch (error) {
      console.error("오로라 환영을 지우지 못했습니다.", error);
    }
  }

  /**
   * 지금 비눗방울에 보이는 오로라 캐릭터 그림 주소입니다.
   */
  function get_sketch_float_pose_src() {
    return float_joy_current_pose_src || FLOAT_JOY_SRC;
  }

  /**
   * 오로라 방울을 눌렀을 때, 지금과 다른 캐릭터 포즈로 바꿉니다.
   * 바꾼 그림 주소를 돌려 주어 중앙 환영에도 바로 쓸 수 있게 합니다.
   */
  function change_sketch_float_pose_random() {
    try {
      const next_src = pick_float_pose_src(float_joy_current_pose_src);
      apply_float_joy_pose(next_src, {
        is_instant: false,
        fade_ms: FLOAT_JOY_MOOD_POSE_FADE_MS,
      });
      float_joy_pose_ready_at = (window.performance && performance.now
        ? performance.now()
        : Date.now()) + FLOAT_JOY_POSE_COOLDOWN_MS;
      return next_src || get_sketch_float_pose_src();
    } catch (error) {
      console.error("오로라 방울 캐릭터를 바꾸지 못했습니다. 지금 모습을 유지합니다.", error);
      return get_sketch_float_pose_src();
    }
  }

  /**
   * 중앙 환영을 재생합니다. (공통)
   */
  function play_center_vision(options) {
    const settings = options || {};
    const vision = document.getElementById(settings.vision_id);
    const image = document.getElementById(settings.image_id);
    const src = String(settings.src || "").trim();
    if (!vision || !image || !src) {
      console.error("중앙 환영을 시작할 재료가 부족합니다.", settings.vision_id);
      return 0;
    }

    image.alt = settings.alt || "";
    image.src = src;
    vision.hidden = false;
    vision.removeAttribute("hidden");
    vision.setAttribute("aria-hidden", "false");
    vision.classList.remove("is_playing");
    void vision.offsetWidth;
    vision.classList.add("is_playing");
    return has_reduced_motion() ? SKETCH_VISION_REDUCED_MS : SKETCH_VISION_PLAY_MS;
  }

  /**
   * 뽑힌 타로 카드 캐릭터를 화면 중앙에 희미하게 보여 주었다가 천천히 사라지게 합니다.
   */
  function play_sketch_tarot_vision(card) {
    try {
      if (!card) {
        return;
      }
      clear_sketch_aurora_vision();
      window.clearTimeout(sketch_tarot_vision_timer_id);
      sketch_tarot_vision_timer_id = 0;
      sketch_tarot_vision_token += 1;
      const play_token = sketch_tarot_vision_token;

      const folder = root.TAROT_FOLDER || "images/tarot/";
      const src = typeof root.tarot_face_src === "function"
        ? root.tarot_face_src(card)
        : (folder + card.file);

      const play_ms = play_center_vision({
        vision_id: "sketch_tarot_vision",
        image_id: "sketch_tarot_vision_image",
        src: src,
        alt: card.name ? (card.name + " 카드") : "",
      });
      if (!play_ms) {
        return;
      }

      if (typeof root.prepare_tarot_face === "function") {
        root.prepare_tarot_face(card).then(function on_vision_face_ready(ready_src) {
          if (play_token !== sketch_tarot_vision_token || !ready_src) {
            return;
          }
          const image = document.getElementById("sketch_tarot_vision_image");
          if (image && image.getAttribute("src") !== ready_src) {
            image.src = ready_src;
          }
        }).catch(function on_vision_face_failed() {
          // 번역 그림이 없어도 기본 그림으로 충분합니다.
        });
      }

      sketch_tarot_vision_timer_id = window.setTimeout(function on_tarot_vision_done() {
        if (play_token !== sketch_tarot_vision_token) {
          return;
        }
        clear_sketch_tarot_vision();
      }, play_ms + 40);
    } catch (error) {
      console.error("타로 환영을 보여 주지 못했습니다.", error);
      clear_sketch_tarot_vision();
    }
  }

  /**
   * 오로라 캐릭터를 화면 중앙에 희미하게 보여 주었다가 천천히 사라지게 합니다.
   */
  function play_sketch_aurora_vision(image_src, alt_text) {
    try {
      const src = String(image_src || "").trim() || get_sketch_float_pose_src();
      if (!src) {
        return;
      }
      clear_sketch_tarot_vision();
      window.clearTimeout(sketch_aurora_vision_timer_id);
      sketch_aurora_vision_timer_id = 0;
      sketch_aurora_vision_token += 1;
      const play_token = sketch_aurora_vision_token;

      const play_ms = play_center_vision({
        vision_id: "sketch_aurora_vision",
        image_id: "sketch_aurora_vision_image",
        src: src,
        alt: alt_text || "오로라 캐릭터",
      });
      if (!play_ms) {
        return;
      }

      sketch_aurora_vision_timer_id = window.setTimeout(function on_aurora_vision_done() {
        if (play_token !== sketch_aurora_vision_token) {
          return;
        }
        clear_sketch_aurora_vision();
      }, play_ms + 40);
    } catch (error) {
      console.error("오로라 환영을 보여 주지 못했습니다.", error);
      clear_sketch_aurora_vision();
    }
  }

  root.set_float_tarot_card_back = set_float_tarot_card_back;
  root.set_float_tarot_card_face = set_float_tarot_card_face;
  root.get_sketch_float_pose_src = get_sketch_float_pose_src;
  root.change_sketch_float_pose_random = change_sketch_float_pose_random;
  root.play_sketch_tarot_vision = play_sketch_tarot_vision;
  root.clear_sketch_tarot_vision = clear_sketch_tarot_vision;
  root.play_sketch_aurora_vision = play_sketch_aurora_vision;
  root.clear_sketch_aurora_vision = clear_sketch_aurora_vision;

  function start_sketch_module() {
    build_space_background();
    bind_float_joy_tap();
    bind_float_tarot_tap();
    bind_float_face_tap();
    // tarot.js가 이 파일보다 뒤에 로드되므로, 한 박자 뒤에 타로·렌즈 방울을 둡니다.
    window.setTimeout(function place_extra_float_bubbles() {
      place_float_tarot();
      place_float_face();
    }, 0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start_sketch_module);
  } else {
    start_sketch_module();
  }
})();
