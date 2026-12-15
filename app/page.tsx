"use client";

import { useEffect, useRef } from "react";
import { FaDiscord, FaGithub, FaInstagram, FaSpotify, FaYoutube, FaSoundcloud } from "react-icons/fa";
import SocialLink from "./link";
import Logo from "./logo.png";
import Image from "next/image";

export default function Home() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const context = canvas.getContext("2d");
		if (!context) return;

		canvas.width = 256;
		canvas.height = 256;

		const width = canvas.clientWidth;
		const height = canvas.clientHeight;

		class Star {
			x: number;
			y: number;
			size: number;
			rotation: number;

			constructor() {
				this.x = Math.random() * 256;
				this.y = Math.random() * 256;
				this.size = Math.random() * 5;
				this.rotation = Math.random() * Math.PI * 2;
			}

			update() {
				this.size--;
				this.rotation = Math.random() * Math.PI * 2;

				if (this.size <= 0) {
					this.x = Math.random() * 256;
					this.y = Math.random() * 256;
					this.size = Math.random() * 5;
				}
			}

			draw() {
				context!.beginPath();

				for (let i = 0; i < 10; i++) {
					const angle = (Math.PI / 5) * i + this.rotation;
					const r = i % 2 === 0 ? this.size : this.size / 2;

					const x = this.x + Math.cos(angle) * r;
					const y = this.y + Math.sin(angle) * r;

					if (i === 0) context!.moveTo(x, y);
					else context!.lineTo(x, y);
				}

				context!.closePath();
				context!.fillStyle = `rgba(${Math.random() * 255}, 255, 255, ${Math.random()})`;
				context!.fill();
			}
		}

		const stars: Star[] = [];

		function loop() {
			context!.fillStyle = "rgb(0, 0, 0)";
			context!.fillRect(0, 0, width, height);

			const STAR_COUNT = 100;

			while (stars.length < STAR_COUNT) {
				stars.push(new Star());
			}

			for (const star of stars) {
				star.update();
				star.draw();
			}
		}

		for (let i = 0; i < 30; i++) {
			loop();
		}

		const interval = window.setInterval(loop, 160);

		return () => window.clearInterval(interval);
	}, []);

	return (
		<>
			<div className="bio">
				<Image className="logo" src={Logo} alt="" style={{
					minHeight: 250
				}} />

				<div className="socials">
					<SocialLink icon={FaGithub} href="https://github.com/NicholasC2" name="github" />
					<div className="dot" />
					<SocialLink icon={FaInstagram} href="https://instagram.com/nicholasc.died" name="instagram" />
					<div className="dot" />
					<SocialLink icon={FaDiscord} href="https://discordapp.com/users/nick.c_" name="discord" />
					<div className="dot" />
					<SocialLink icon={FaYoutube} href="https://youtube.com/@nicholasc404" name="youtube" />
					<div className="dot" />
					<SocialLink icon={FaSpotify} href="https://open.spotify.com/user/31myoemelk2vzmcth5qvg64hpslq" name="spotify" />
					<div className="dot" />
					<SocialLink icon={FaSoundcloud} href="https://soundcloud.com/deziner_cutzz" name="soundcloud" />
				</div>
			</div>

			<canvas ref={canvasRef} className="matrix-canvas" />
		</>
	);
}
