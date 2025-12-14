
import type { PromptStyle } from './types';

export const PROMPTS: PromptStyle[] = [
  // Sticker Styles (New Category)
  {
    id: 'sticker_daily',
    label: '日常用語',
    category: 'sticker',
    prompt: 'Generate a cute Q-version (chibi) sticker illustration based on the uploaded person\'s face. Maintain the key features like hair color, glasses, or facial hair but simplify it into a cartoon style. The character is expressing a "Daily Life" theme (e.g., giving a thumbs up, saying OK, or drinking water). The art style should be vector-like, colorful, with bold outlines and a white border around the character, suitable for a Line sticker. White background. Expression: Happy and casual.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_12.png'
  },
  {
    id: 'sticker_greeting',
    label: '打招呼',
    category: 'sticker',
    prompt: 'Generate a cute Q-version (chibi) sticker illustration based on the uploaded person\'s face. Maintain key facial features but simplify into a cartoon style. The character is waving a hand energetically with a big smile, representing a "Hello" or "Hi" greeting. Vibrant colors, vector art style, bold outlines, white sticker border, white background. Cute and friendly vibe.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_13.png'
  },
  {
    id: 'sticker_holiday',
    label: '節日祝福',
    category: 'sticker',
    prompt: 'Generate a festive Q-version (chibi) sticker illustration based on the uploaded person. The character is holding a small gift box or confetti is falling around them. Expression is celebrating and joyful. Art style: Cute 2D vector illustration, bright colors, bold outlines, white sticker border, white background. Theme: Celebration/Holiday.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_14.png'
  },
  {
    id: 'sticker_response',
    label: '回應篇',
    category: 'sticker',
    prompt: 'Generate a funny Q-version (chibi) sticker illustration based on the uploaded person. The character is making an "OK" sign with their fingers or holding a sign that says "YES". Expression is confident and approving. Art style: Flat vector design, clean lines, white sticker border, white background. Suitable for chat responses.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_12.png'
  },
  {
    id: 'sticker_work',
    label: '上班族',
    category: 'sticker',
    prompt: 'Generate a Q-version (chibi) sticker illustration based on the uploaded person. The character looks tired, holding a coffee mug, or typing on a laptop with flames in the background (busy mode). Funny and relatable office worker vibe. Art style: Cute cartoon, expressive facial features, bold outlines, white sticker border, white background.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_2.png'
  },
  {
    id: 'sticker_couple',
    label: '老公老婆',
    category: 'sticker',
    prompt: 'Generate a romantic/cute Q-version (chibi) sticker illustration based on the uploaded person. The character is blowing a kiss with a heart floating nearby. Expression is affectionate and sweet. Art style: Soft pastel colors, cute anime style, bold outlines, white sticker border, white background. Theme: Love and Affection.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_6.png'
  },
  {
    id: 'sticker_meme',
    label: '迷因搞笑',
    category: 'sticker',
    prompt: 'Generate a funny Q-version (chibi) sticker illustration based on the uploaded person. The character has an exaggerated facial expression (like a dramatic shock, facepalm, or a smug grin). Art style: Meme-style cartoon, expressive, bold lines, white sticker border, white background. Use comic visual effects like speed lines or sweat drops.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_10.png'
  },

  {
    id: 'style_1',
    label: '奢華性感',
    category: 'classic',
    prompt: 'A hyper-realistic black and white high-fashion editorial portrait, preserving original facial features, hairstyle, and body proportions. The person is wearing a fitted white shirt, half-unbuttoned to reveal the chest, paired with low-waisted trousers. The fabric is flowing and elegant, exuding a sensual and luxurious aura. The pose is confident and slightly provocative: leaning against a minimalist wall, with a casual and natural posture. The lighting is dramatic, creating a strong mood with high contrast—deep shadows defining the jawline and cheekbones, and soft highlights tracing the folds of the oversized shirt. The atmosphere is sexy, mysterious, and fashion-forward, like a cover shot for a luxury magazine. Shot in 8K Leica monochrome style, with sharp, crisp textures, rich tonality, fine grain, and a timeless black aesthetic. Overall vibe: sensual, bold, and highly fashionable.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/4f4e754f-12c8-472e-8a21-7290c0a52093'
  },
  {
    id: 'style_2',
    label: '沉靜睿智',
    category: 'classic',
    prompt: 'An 8K Leica style black and white hyper-realistic close-up portrait. The person has distinct facial features and a simple hairstyle, wearing a turtleneck sweater, projecting a confident and restrained demeanor. The lighting is dramatic and high-contrast, with a strong beam of light from the top left, illuminating the right side of the face, creating sharp highlights and shadows that accentuate facial contours and details. Deep shadows define the jawline and cheekbones, while soft highlights gently trace the texture of the sweater. The background is simple, enhancing the person\'s serene presence. The overall atmosphere is tranquil, intelligent, and artistic, reminiscent of an inside page of a high-fashion magazine. With sharp, crisp textures, rich tonality, fine grain, and a timeless black aesthetic. Overall vibe: profound, expressive, and highly fashionable.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_2.png'
  },
  {
    id: 'style_3',
    label: '溫柔日常',
    category: 'classic',
    prompt: 'A hyper-realistic high-fashion black and white editorial portrait, preserving original facial features, hairstyle, and body proportions. The person is holding a white bowl and a silver spoon near their mouth, as if eating soup or tasting a beverage. They have dark hair and look directly at the camera with a neutral, slightly contemplative expression. They are wearing a dark, possibly black, sweater with the collar of a patterned shirt peeking out. The background is a soft-focus of green plants and light brown elements, suggesting an outdoor or rustic setting. The lighting is soft and natural, creating a gentle, everyday atmosphere. The mood is sexy, playful, and fashion-forward, like a luxury magazine cover. Shot in 8K Leica monochrome style, with sharp, crisp textures, rich tonality, fine grain, and a timeless natural aesthetic. Overall vibe: sensual, bold, and highly fashionable.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_3.png'
  },
  {
    id: 'style_4',
    label: '電影故事',
    category: 'classic',
    prompt: 'A hyper-realistic high-fashion black and white editorial portrait, preserving original facial features, hairstyle, and body proportions. Documentary photography, cinematic feel, soft natural light. Half of the young person\'s face is obscured by a wooden door frame, viewed from behind the frame with a direct gaze. Medium close-up, horizontal perspective, warm and soft tones, slight film grain, serene atmosphere. The lighting is dramatic, creating a strong mood with high contrast—deep shadows defining the jawline and cheekbones. The atmosphere is sexy, playful, and fashion-forward, like a luxury magazine cover. Shot in 8K Leica black style, with sharp, crisp textures, rich tonality, fine grain, and a timeless black aesthetic. Overall vibe: sensual, bold, and highly fashionable.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_4.png'
  },
  {
    id: 'style_5',
    label: '復古居家',
    category: 'classic',
    prompt: 'A hyper-realistic high-fashion portrait. The person sits on a wooden chair, body slightly tilted, left hand supporting the chin, right hand resting on the leg, looking at the camera. A mix of indoor natural light and artificial lighting; soft artificial light from a vanity lamp on the right creates a warm atmosphere, while the left side is in deeper shadow. Medium shot, eye-level, slightly low angle. Shot on a Leica M6 with Portra 400 film. The style is lifelike, realistic, with a retro film feel. Japanese style, soft, quiet, thoughtful, at home, serene, in a personal thinking space. The overall image has a warm film grain, moderate color saturation, creating a nostalgic and authentic everyday feeling.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_5.png'
  },
  {
    id: 'style_6',
    label: '溫暖親切',
    category: 'classic',
    prompt: 'A close-up half-body portrait of a person wearing an orange turtleneck sweater over a dark gray shirt. They are slightly turned towards the camera with a gentle expression and a friendly smile, with their left hand lightly covering their mouth. Soft natural light illuminates the face, creating a warm and pleasant atmosphere. The shot is a front-facing close-up from a slightly low angle, showing an intimate and casual naturalistic style. Simulates the effect of a Canon EOS 5D Mark IV camera with Kodak Portra 400 film.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_6.png'
  },
  {
    id: 'style_7',
    label: '閒適沉思',
    category: 'classic',
    prompt: 'A hyper-realistic high-fashion black and white editorial portrait, preserving original facial features, hairstyle, and body proportions. A side-profile portrait of a person wearing a dark gray argyle cardigan and a white T-shirt, with a blue beaded necklace. They are blowing a bubble with gum, gazing intently out a window. The light is soft and natural, as if coming through the window, evenly illuminating the person\'s face. The shot is a medium side-profile, capturing the person from the chest up. The style is realistic photography, with a warm and tranquil tone, and a relaxed, contemplative atmosphere. Shot in 8K Leica monochrome style. Overall vibe: sensual, bold, and highly fashionable.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_7.png'
  },
  {
    id: 'style_8',
    label: '時尚俏皮',
    category: 'classic',
    prompt: 'A hyper-realistic high-fashion black and white editorial portrait. A close-up portrait where the person is smiling, pulling at their cheeks with both index fingers to make a funny face, wearing brown-framed glasses. They are in a yellow knit cardigan, revealing tattoos on their arm and multiple bracelets and a watch on their wrist. The background is a simple, cream-colored vertically textured wall. Shot with soft, even natural light from a slightly high angle, creating a sense of intimacy. The style is fashion-magazine portrait photography, with a lighthearted and cheerful tone, and a warm, humorous atmosphere. Shot in 8K Leica monochrome style with a timeless black aesthetic. Overall vibe: sensual, playful, and highly fashionable.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_8.png'
  },
  {
    id: 'style_9',
    label: '懷舊電話',
    category: 'classic',
    prompt: 'A hyper-realistic high-fashion black and white editorial portrait. Indoors, a person wearing an orange sweater holds a black telephone receiver to their ear, looking at the camera. The shot is at eye-level with soft, natural light that makes facial details clear and the skin tone warm. The overall tone is warm, with a nostalgic film texture. The lighting is dramatic and high-contrast. The atmosphere is sexy, playful, and fashion-forward, like a luxury magazine cover. Shot in 8K Leica monochrome style, with sharp textures and a timeless black aesthetic. Overall vibe: sensual, bold, and highly fashionable.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_9.png'
  },
  {
    id: 'style_10',
    label: '搞怪西裝',
    category: 'classic',
    prompt: 'A hyper-realistic black and white high-fashion editorial portrait, preserving original facial features and proportions. A person in a dark blue suit, white shirt, and white bow tie has cute cartoon stickers (like teardrops, stars, clouds) on their face. They have wide eyes and an open mouth showing teeth, making an exaggerated surprised or goofy expression. Set against a light gray background, close-up shot, with neutral, slightly backlit, or soft diffused light, creating a bright, lively, and whimsical atmosphere. Fujifilm film look. The lighting is dramatic, high-contrast, like a luxury magazine cover. Shot in 8K Leica monochrome style, with sharp textures and a timeless black aesthetic. Overall vibe: sexy, mysterious, and fashion-forward.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_10.png'
  },
  // Director Styles
  {
    id: 'director_kubrick',
    label: '庫柏力克',
    category: 'director',
    prompt: 'A cinematic portrait in the style of Stanley Kubrick. Perfectly symmetrical composition with a central perspective. Cold, sterile color palette with harsh, precise lighting. The subject has an intense "Kubrick Stare", looking slightly up from beneath the brows. High contrast, sharp focus, wide-angle lens feel, and an eerie, psychological atmosphere reminiscent of "The Shining" or "2001: A Space Odyssey".',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_2.png'
  },
  {
    id: 'director_nolan',
    label: '諾蘭',
    category: 'director',
    prompt: 'A cinematic portrait in the style of Christopher Nolan. Muted color palette with cold blues and teals, high contrast, and deep blacks. Shot on IMAX film stock with visible fine grain. The lighting is realistic but dramatic, emphasizing texture and seriousness. The subject looks determined and intense. Shallow depth of field with sharp focus on the eyes. A gritty, grounded, and epic atmosphere reminiscent of "The Dark Knight" or "Inception".',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/4f4e754f-12c8-472e-8a21-7290c0a52093'
  },
  {
    id: 'director_spielberg',
    label: '史匹柏',
    category: 'director',
    prompt: 'A cinematic portrait in the style of Steven Spielberg. Strong, warm backlighting creating a "God ray" halo effect behind the subject. The subject is looking upwards or off-camera with an expression of awe and wonder ("The Spielberg Face"). High emotional resonance, soft diffusion, and a magical, nostalgic atmosphere. Classic Hollywood visual storytelling lighting.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_6.png'
  },
  {
    id: 'director_fincher',
    label: '芬奇',
    category: 'director',
    prompt: 'A cinematic portrait in the style of David Fincher. Low-key lighting with deep, crushing shadows and a subtle green or yellow tint in the color grading. Extremely high contrast and clinical sharpness. The camera movement feels calculated and steady. The atmosphere is tense, psychological, and moody, reminiscent of "Fight Club" or "The Social Network". Digital cinema aesthetic with precise control over details.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_11.png'
  },
  {
    id: 'director_wes',
    label: '韋斯安德森',
    category: 'director',
    prompt: 'A cinematic portrait in the style of Wes Anderson. Perfectly symmetrical, flat composition. A pastel color palette featuring soft pinks, blues, and yellows. The lighting is flat and even. The subject looks directly at the camera with a deadpan, quirky expression. Retro styling, whimsical props, and a storybook-like aesthetic. High saturation but matte finish.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_13.png'
  },
  {
    id: 'director_wong',
    label: '王家衛',
    category: 'director',
    prompt: 'A cinematic portrait in the style of Wong Kar-wai. High saturation with neon lighting—reds, greens, and ambers. A dreamlike, moody atmosphere with a slight motion blur or step-printing effect to suggest the passage of time. The composition is intimate and slightly voyeuristic, shot through foreground objects. A feeling of urban loneliness, romance, and nostalgia.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_9.png'
  },
  {
    id: 'director_bong',
    label: '奉俊昊',
    category: 'director',
    prompt: 'A cinematic portrait in the style of Bong Joon-ho. Sharp, clear contrast between warm and cool lighting zones. The lighting emphasizes environmental texture and social context. A mix of dark humor and dramatic tension in the subject\'s expression. The composition is precise and geometric, often using architectural lines (stairs, windows) to frame the subject. Satirical, polished, and intense.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_5.png'
  },
  {
    id: 'director_koreeda',
    label: '是枝裕和',
    category: 'director',
    prompt: 'A cinematic portrait in the style of Hirokazu Kore-eda. Soft, abundant natural light, often slightly overexposed to create a gentle, airy feel. The composition is unpretentious and documentary-like, capturing a raw, slice-of-life moment. The subject looks relaxed, authentic, and human. Warm, low-contrast color grading evoking a sense of family, memory, and everyday beauty.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_12.png'
  },
  {
    id: 'director_scott',
    label: '雷利史考特',
    category: 'director',
    prompt: 'A cinematic portrait in the style of Ridley Scott. Atmospheric lighting with visible haze, smoke, or dust particles. Strong backlighting creating shafts of light ("God rays"). High contrast with gritty but detailed textures. The color palette leans towards cool blues or industrial oranges. An epic, grand scale feel, even in a portrait. Intense, dramatic, and visually stunning.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_4.png'
  },
  {
    id: 'director_tarkovsky',
    label: '塔可夫斯基',
    category: 'director',
    prompt: 'A cinematic portrait in the style of Andrei Tarkovsky. Soft, diffused, almost spiritual lighting. Muted, desaturated, or sepia-toned colors. Elements of water, rain, or reflections are present or implied. The atmosphere is slow, meditative, and dreamlike. Long-take aesthetic, deep focus, and a poetic, metaphysical connection to nature and memory.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_7.png'
  },
  // Creative Styles
  {
    id: 'style_11',
    label: '賽博龐克',
    category: 'creative',
    prompt: 'A hyper-realistic cyberpunk-themed portrait, preserving the original facial features. The person is set against a neon-lit, rainy, futuristic cityscape. They are wearing sleek, high-tech clothing with glowing elements. The lighting is dramatic, with vibrant neon reflections on wet surfaces and casting deep shadows, creating a Blade Runner-esque atmosphere. The overall vibe is edgy, futuristic, and cinematic.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_11.png'
  },
  {
    id: 'style_12',
    label: '水彩畫風',
    category: 'creative',
    prompt: 'Transform the photo into a delicate and expressive watercolor painting, preserving the likeness and facial features of the person. Use a soft color palette with gentle washes and bleeding colors. The background should be abstract with splashes of color that complement the subject. The style should capture the fluidity and transparency of watercolor, with visible paper texture and subtle brushstrokes. The mood is dreamy, artistic, and ethereal.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_12.png'
  },
  {
    id: 'style_13',
    label: '復古漫畫',
    category: 'creative',
    prompt: 'Re-imagine the portrait in a classic 1960s pop art comic book style, preserving the main facial features. Use bold, black outlines, a limited color palette, and Ben-Day dots for shading. The expression should be slightly exaggerated for dramatic effect. Add a speech bubble or a caption box with a classic comic book phrase like "POW!" or "WHAAM!". The background should be a simple, solid color or a graphic pattern. The overall feel is dynamic, retro, and graphic.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_13.png'
  },
  {
    id: 'style_14',
    label: '奇幻精靈',
    category: 'creative',
    prompt: 'Transform the person into a mystical fantasy elf, maintaining their core facial structure. Add elegant, pointed ears and subtle, glowing fantasy markings on their skin. Their hair is styled intricately, perhaps with braids and leaves woven in. They are wearing ethereal, flowing garments suitable for a forest dweller. The setting is an enchanted, sun-dappled forest with glowing particles in the air. The lighting is magical and soft, giving the portrait a high-fantasy, otherworldly feel.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_14.png'
  },
  {
    id: 'style_15',
    label: '巴洛克油畫',
    category: 'creative',
    prompt: 'Recreate the portrait in the style of a Baroque oil painting, preserving the person\'s likeness. Use dramatic chiaroscuro lighting, with deep, rich shadows and intense highlights to create a sense of volume and drama, reminiscent of Caravaggio or Rembrandt. The person is dressed in ornate, period-appropriate clothing with luxurious fabrics like velvet and lace. The background is dark and atmospheric. The overall mood is grand, emotional, and timeless.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_15.png'
  },
  // Male Styles
  {
    id: 'male_style_1',
    label: '隨性專業',
    category: 'male',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a male model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Casual professional style: wearing a fitted suit jacket and casual trousers, with both hands naturally in the trouser pockets, body slightly turned, looking directly at the camera, showing a confident and easy-going attitude. The lighting focuses on the face and upper body, creating soft shadow layers.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/4f4e754f-12c8-472e-8a21-7290c0a52093'
  },
  {
    id: 'male_style_2',
    label: '沉穩思考',
    category: 'male',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a male model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Calm and thoughtful style: wearing a simple solid-color T-shirt and jeans, one hand lightly touching the chin, head slightly tilted, looking into the distance, creating a thoughtful and introverted atmosphere. The lighting comes from the side, emphasizing the facial contours and the model\'s expression.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_2.png'
  },
  {
    id: 'male_style_3',
    label: '時尚自信',
    category: 'male',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a male model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Fashionably confident style: wearing a stylish leather jacket and black trousers, arms crossed over the chest, standing tall, looking at the camera with a firm gaze. Use strong top lighting to create dramatic shadows, highlighting the model\'s masculine aura.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_4.png'
  },
  {
    id: 'male_style_4',
    label: '輕鬆休閒',
    category: 'male',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a male model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Relaxed casual style: wearing a loose hoodie and sweatpants, body slightly tilted, one hand lightly touching the brim of the hood, showing a friendly smile, creating a relaxed and lively atmosphere. Use soft front lighting to make the image look bright and comfortable.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_8.png'
  },
  {
    id: 'male_style_5',
    label: '優雅紳士',
    category: 'male',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a male model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Elegant gentleman style: wearing a three-piece suit, holding a hardcover book, body facing the camera, slightly nodding, showing an intellectual and elegant temperament. The lighting is evenly distributed over the model\'s entire body, highlighting the texture and details of the suit.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_7.png'
  },
  // Female Styles
  {
    id: 'female_style_1',
    label: '優雅曲線',
    category: 'female',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a female model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Elegant curve style: wearing a flowing long gown, body slightly turned, one hand lightly on the waist, the other hand hanging naturally, showing a soft S-shaped curve. The lighting is soft and even, highlighting the flow of the gown and the model\'s elegant temperament.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_3.png'
  },
  {
    id: 'female_style_2',
    label: '自信時尚',
    category: 'female',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a female model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Confident fashion style: wearing a well-tailored dress, standing with legs crossed, one hand lightly resting on the other arm, looking firmly at the camera. Use side backlighting to create a halo around the model, emphasizing her confidence and fashion sense.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/4f4e754f-12c8-472e-8a21-7290c0a52093'
  },
  {
    id: 'female_style_3',
    label: '甜美活力',
    category: 'female',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a female model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Sweet and energetic style: wearing a simple casual outfit, one foot slightly lifted, hands lightly touching the hair, with a sweet smile on her face, creating a lively and cheerful atmosphere. Use soft front lighting to fill the picture with a sense of freshness.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_6.png'
  },
  {
    id: 'female_style_4',
    label: '知性藝術',
    category: 'female',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a female model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Intellectual and artistic style: wearing a simple blouse and high-waisted skirt, holding an art book, body slightly leaning forward, looking at the art book with a gentle gaze. The lighting focuses on the face and the art book, creating a focused and intellectual atmosphere.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_5.png'
  },
  {
    id: 'female_style_5',
    label: '自然清新',
    category: 'female',
    prompt: 'Use the face from the uploaded photo, and preserve details. Generate a full-body standing portrait of a female model. The background is a simple, light black wall, with the person lit. The pose and style are as follows: Natural and fresh style: wearing a simple white dress, hands gently folded in front, head slightly raised, looking into the distance, showing a quiet and natural temperament. Use the effect of natural light from a window, letting the light fall gently on the model.',
    previewImageUrl: 'https://storage.googleapis.com/aistudio-project-marketplace-assets/957e8ff32822476fb8c8b871c5521b4a/previews/style_12.png'
  }
];
