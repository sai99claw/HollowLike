# 枝間鴿行 美術 prompt 包（A 暮色紙雕 × 水墨，鳥人族主角）

共用風格描述已接在每段 prompt 後面。生圖順序：先做主角三視圖並選出定稿，再拿定稿當角色參考做其他圖。

## 1. 主角三視圖（先做這張）（3:2，1216×832）

定下鳥人族主角的長相、比例和服裝。之後所有角色圖都拿這張當參考圖，角色才會一致。

參考圖：不需要參考圖。選出最好的一張後，存成「主角定稿」。

Prompt:

```
Character design turnaround sheet of a slender bird-folk warrior with the head of a rock dove: slate-grey feathers, an iridescent green-and-violet neck ruff worn like a scarf, a short dark beak with a pale cere, round amber-orange eyes; a short undyed hemp jacket with a cross-tied azurite-blue sash, cloth-wrapped legs and three-toed bird talons, folded wings on his back worn like a short cape with two dark wing bars, a pointed fan tail like a coat tail. Full body, shown in a row: front view, three-quarter view, side view and back view, standing on a plain warm rice-paper background. Consistent proportions, about 4.5 heads tall with a slightly large round head so he reads at small size; round puffed chest. Twin curved knives shaped like flight feathers at his hips; in one view, five feather blades (white with azurite edges) float in a fan behind his back. Small callout sketches of the feather knife and one feather blade. Clean silhouettes, flat paper-cut pieces with dark ink outlines and two-tone shading. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, dynamic background, scenery, multiple characters, inconsistent costume
```

Midjourney:

```
Character design turnaround sheet of a slender bird-folk warrior with the head of a rock dove: slate-grey feathers, an iridescent green-and-violet neck ruff worn like a scarf, a short dark beak with a pale cere, round amber-orange eyes; a short undyed hemp jacket with a cross-tied azurite-blue sash, cloth-wrapped legs and three-toed bird talons, folded wings on his back worn like a short cape with two dark wing bars, a pointed fan tail like a coat tail. Full body, shown in a row: front view, three-quarter view, side view and back view, standing on a plain warm rice-paper background. Consistent proportions, about 4.5 heads tall with a slightly large round head so he reads at small size; round puffed chest. Twin curved knives shaped like flight feathers at his hips; in one view, five feather blades (white with azurite edges) float in a fan behind his back. Small callout sketches of the feather knife and one feather blade. Clean silhouettes, flat paper-cut pieces with dark ink outlines and two-tone shading. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 3:2 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 2. 剪紙關節零件表（1:1，1024×1024）

給 Godot 骨架動畫用的拆件圖：頭、身體、手臂、翅膀、尾巴、腿分開擺好。

參考圖：上傳「主角定稿」當角色參考。

Prompt:

```
Cut-out animation puppet parts sheet for the same bird-folk hero (a slender bird-folk warrior with the head of a rock dove: slate-grey feathers, an iridescent green-and-violet neck ruff worn like a scarf, a short dark beak with a pale cere, round amber-orange eyes; a short undyed hemp jacket with a cross-tied azurite-blue sash, cloth-wrapped legs and three-toed bird talons, folded wings on his back worn like a short cape with two dark wing bars, a pointed fan tail like a coat tail). Every body part is a separate flat cut-paper piece laid out neatly with space between them on a plain light rice-paper background: head with beak in side profile, neck ruff, torso with hemp jacket and azurite sash, upper arm, forearm with feathered cuff, hand holding a feather knife, folded wing cape, tail fan, thigh, shin, talon foot (two of each limb), five feather blades. All pieces in side profile facing right, same scale, lit from the upper left, joint ends rounded and overlapping for rigging, dark ink outline, two-tone shading, no cast shadows between pieces. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, assembled character, overlapping pieces, perspective, background scenery
```

Midjourney:

```
Cut-out animation puppet parts sheet for the same bird-folk hero (a slender bird-folk warrior with the head of a rock dove: slate-grey feathers, an iridescent green-and-violet neck ruff worn like a scarf, a short dark beak with a pale cere, round amber-orange eyes; a short undyed hemp jacket with a cross-tied azurite-blue sash, cloth-wrapped legs and three-toed bird talons, folded wings on his back worn like a short cape with two dark wing bars, a pointed fan tail like a coat tail). Every body part is a separate flat cut-paper piece laid out neatly with space between them on a plain light rice-paper background: head with beak in side profile, neck ruff, torso with hemp jacket and azurite sash, upper arm, forearm with feathered cuff, hand holding a feather knife, folded wing cape, tail fan, thigh, shin, talon foot (two of each limb), five feather blades. All pieces in side profile facing right, same scale, lit from the upper left, joint ends rounded and overlapping for rigging, dark ink outline, two-tone shading, no cast shadows between pieces. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 1:1 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 3. 主角動作關鍵姿勢（16:9，1344×768）

確認動作的剪影和力道：待機、跑、跳、衝刺、三段斬、下劈、射羽、收羽、受擊。

參考圖：上傳「主角定稿」當角色參考。

Prompt:

```
Animation key pose sheet of the same bird-folk hero (a slender bird-folk warrior with the head of a rock dove: slate-grey feathers, an iridescent green-and-violet neck ruff worn like a scarf, a short dark beak with a pale cere, round amber-orange eyes; a short undyed hemp jacket with a cross-tied azurite-blue sash, cloth-wrapped legs and three-toed bird talons, folded wings on his back worn like a short cape with two dark wing bars, a pointed fan tail like a coat tail) in side view facing right, ten poses in two rows on a plain rice-paper background: idle stance, running, jump apex, air dash with a motion streak, first slash anticipation, second slash follow-through with a white dry-brush arc, downward plunge strike, throwing five feather blades in a fan, recalling the blades with an outstretched hand, hurt recoil. Consistent proportions and costume, clear readable silhouettes, energetic poses, ink outline, two-tone paper-cut shading. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, background scenery, multiple different characters, inconsistent costume
```

Midjourney:

```
Animation key pose sheet of the same bird-folk hero (a slender bird-folk warrior with the head of a rock dove: slate-grey feathers, an iridescent green-and-violet neck ruff worn like a scarf, a short dark beak with a pale cere, round amber-orange eyes; a short undyed hemp jacket with a cross-tied azurite-blue sash, cloth-wrapped legs and three-toed bird talons, folded wings on his back worn like a short cape with two dark wing bars, a pointed fan tail like a coat tail) in side view facing right, ten poses in two rows on a plain rice-paper background: idle stance, running, jump apex, air dash with a motion streak, first slash anticipation, second slash follow-through with a white dry-brush arc, downward plunge strike, throwing five feather blades in a fan, recalling the blades with an outstretched hand, hurt recoil. Consistent proportions and costume, clear readable silhouettes, energetic poses, ink outline, two-tone paper-cut shading. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 16:9 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 4. 主視覺（16:9，1344×768）

定整個遊戲的氣氛和色調。選定後拿它當風格參考，後面每張圖都比對它。

參考圖：上傳「主角定稿」當角色參考。

Prompt:

```
Key art for a 2D action roguelike. A slender bird-folk warrior with the head of a rock dove: slate-grey feathers, an iridescent green-and-violet neck ruff worn like a scarf, a short dark beak with a pale cere, round amber-orange eyes; a short undyed hemp jacket with a cross-tied azurite-blue sash, cloth-wrapped legs and three-toed bird talons, folded wings on his back worn like a short cape with two dark wing bars, a pointed fan tail like a coat tail, leaps upward through the hollow inside of a colossal world-tree, holding a curved feather-shaped knife while five white feather blades with azurite edges fan out behind him. Below him, layered paper-cut roots spiral down into darkness; above, the tree opens toward a glowing dusk sky and a sea of clouds. Black ink splatters burst where his blade passes. Strong silhouette, dynamic diagonal composition, the hero is the brightest element in the image. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, flat lighting, centered static pose, text, title logo
```

Midjourney:

```
Key art for a 2D action roguelike. A slender bird-folk warrior with the head of a rock dove: slate-grey feathers, an iridescent green-and-violet neck ruff worn like a scarf, a short dark beak with a pale cere, round amber-orange eyes; a short undyed hemp jacket with a cross-tied azurite-blue sash, cloth-wrapped legs and three-toed bird talons, folded wings on his back worn like a short cape with two dark wing bars, a pointed fan tail like a coat tail, leaps upward through the hollow inside of a colossal world-tree, holding a curved feather-shaped knife while five white feather blades with azurite edges fan out behind him. Below him, layered paper-cut roots spiral down into darkness; above, the tree opens toward a glowing dusk sky and a sea of clouds. Black ink splatters burst where his blade passes. Strong silhouette, dynamic diagonal composition, the hero is the brightest element in the image. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 16:9 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 5. 遊戲畫面模擬（16:9，1344×768）

看實際玩的時候畫面讀不讀得懂：戰鬥層最清楚，遠景退後，前景不擋人。

參考圖：上傳「主角定稿」當角色參考，「主視覺」當風格參考。

Prompt:

```
In-game screenshot of a side-scrolling 2.5D action game, side view of a single combat room in the root caverns beneath a giant tree. Combat layer: chunky paper platforms with visible thickness and a moss trim on top; the small bird-folk hero (rock-dove head, hemp jacket, azurite sash) mid-slash on the left, his slash a crisp white crescent with an azurite edge and dry-brush streaks; on the right, a lacquered black beetle knocked back in a burst of black ink splatter, an acid-spitting snail on a ledge, and a large armored pangolin glowing with a vermilion warning outline as it winds up a charge. Midground: arching paper-cut roots with glowing cyan fungus lanterns. Background: pale ink-wash silhouettes of enormous roots fading into warm mist. Foreground: near-black hanging root tendrils at the top corners, not covering the action. Minimal HUD: a row of feather icons at the top left, five small feather-blade pips. Readable at a glance. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, first-person view, isometric view, cluttered HUD, characters hidden behind foreground
```

Midjourney:

```
In-game screenshot of a side-scrolling 2.5D action game, side view of a single combat room in the root caverns beneath a giant tree. Combat layer: chunky paper platforms with visible thickness and a moss trim on top; the small bird-folk hero (rock-dove head, hemp jacket, azurite sash) mid-slash on the left, his slash a crisp white crescent with an azurite edge and dry-brush streaks; on the right, a lacquered black beetle knocked back in a burst of black ink splatter, an acid-spitting snail on a ledge, and a large armored pangolin glowing with a vermilion warning outline as it winds up a charge. Midground: arching paper-cut roots with glowing cyan fungus lanterns. Background: pale ink-wash silhouettes of enormous roots fading into warm mist. Foreground: near-black hanging root tendrils at the top corners, not covering the action. Minimal HUD: a row of feather icons at the top left, five small feather-blade pips. Readable at a glance. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 16:9 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 6. 根底區敵人（16:9，1344×768）

根底區四種敵人：甲蟲雜兵、吐酸蝸牛、飛蚊群、穿山甲重甲，含出招前的橘紅預警姿勢。

參考圖：「主視覺」當風格參考。

Prompt:

```
Enemy design sheet for the root caverns biome, side view facing left, on a plain rice-paper background, each enemy shown at relative scale next to a small bird-folk silhouette for size: (1) a lacquered black beetle grunt with a domed shell and a thin moss-green rim, (2) an acid-spitting snail with a spiral shell painted in brown ink wash and a glowing yellow-green throat, (3) a swarm of tiny gnats drawn as ink dots, (4) a heavy armored pangolin three times the hero's height with overlapping bark-like scales. For each enemy, an idle pose and an attack wind-up pose with a vermilion warning glow. Strong distinct silhouettes, paper-cut pieces, ink outline. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, cute, cartoon eyes, realistic insects, gore
```

Midjourney:

```
Enemy design sheet for the root caverns biome, side view facing left, on a plain rice-paper background, each enemy shown at relative scale next to a small bird-folk silhouette for size: (1) a lacquered black beetle grunt with a domed shell and a thin moss-green rim, (2) an acid-spitting snail with a spiral shell painted in brown ink wash and a glowing yellow-green throat, (3) a swarm of tiny gnats drawn as ink dots, (4) a heavy armored pangolin three times the hero's height with overlapping bark-like scales. For each enemy, an idle pose and an attack wind-up pose with a vermilion warning glow. Strong distinct silhouettes, paper-cut pieces, ink outline. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 16:9 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 7. 首領：腐根蟾（16:9，1344×768）

根底區首領，兩個階段的輪廓要差很多，玩家不看血條也知道換階段。

參考圖：「主視覺」當風格參考。

Prompt:

```
Boss design: the Rot-Root Toad, a huge toad grown into the roots of the world-tree, ten times the hero's height, warty skin like rotting bark covered in pale fungus, roots threading through its back, a long sticky tongue, cheeks swelling with tiny bugs. Shown in a boss arena in the root caverns: phase one sitting heavily, phase two with its back split open revealing glowing cyan fungus and roots spreading out. A vermilion warning glow on the tongue swipe. The small bird-folk hero stands in the foreground for scale. Dramatic dusk light through the roots, ink splatter, layered paper-cut depth. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, gore, realistic frog, slime, cute
```

Midjourney:

```
Boss design: the Rot-Root Toad, a huge toad grown into the roots of the world-tree, ten times the hero's height, warty skin like rotting bark covered in pale fungus, roots threading through its back, a long sticky tongue, cheeks swelling with tiny bugs. Shown in a boss arena in the root caverns: phase one sitting heavily, phase two with its back split open revealing glowing cyan fungus and roots spreading out. A vermilion warning glow on the tongue swipe. The small bird-folk hero stands in the foreground for scale. Dramatic dusk light through the roots, ink splatter, layered paper-cut depth. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 16:9 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 8. 場景：根底（16:9，1344×768）

第一區的背景與分層：遠景水墨、中景剪紙根拱與螢光菌、戰鬥層平台、前景垂根。

參考圖：「主視覺」當風格參考。

Prompt:

```
Environment concept, background art only, no characters: the root caverns beneath a colossal tree, side view layered like a paper theater. Far layer: pale ink-wash silhouettes of gigantic roots in cool mist. Middle layers: paper-cut root arches with lit cut edges and hanging glowing cyan fungus lanterns. A thin flat play area of mossy paper platforms with visible thickness. Near foreground: dark root tendrils hanging from the top edge. Shafts of warm dusk light fall from the upper left through gaps. Palette: deep brown, moss green, accent fungus cyan. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, characters, people, animals, text
```

Midjourney:

```
Environment concept, background art only, no characters: the root caverns beneath a colossal tree, side view layered like a paper theater. Far layer: pale ink-wash silhouettes of gigantic roots in cool mist. Middle layers: paper-cut root arches with lit cut edges and hanging glowing cyan fungus lanterns. A thin flat play area of mossy paper platforms with visible thickness. Near foreground: dark root tendrils hanging from the top edge. Shafts of warm dusk light fall from the upper left through gaps. Palette: deep brown, moss green, accent fungus cyan. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 16:9 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 9. 場景：樹幹迴廊（16:9，1344×768）

第二區：樹洞走廊、螺旋上升、樹液滑坡、夕陽從樹洞射進來。

參考圖：「主視覺」當風格參考。

Prompt:

```
Environment concept, background art only, no characters: the hollow corridors inside the trunk of the world-tree, side view layered paper diorama. Long wooden platforms and a spiral ramp rising upward, bark grain rendered as ink-wash lines, sap dripping from cracks as glossy amber streams, sunset light streaming in horizontal beams through knotholes, and through an opening a distant view of another giant tree in haze. Palette: warm orange, bark brown, amber. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, characters, people, text, modern objects
```

Midjourney:

```
Environment concept, background art only, no characters: the hollow corridors inside the trunk of the world-tree, side view layered paper diorama. Long wooden platforms and a spiral ramp rising upward, bark grain rendered as ink-wash lines, sap dripping from cracks as glossy amber streams, sunset light streaming in horizontal beams through knotholes, and through an opening a distant view of another giant tree in haze. Palette: warm orange, bark brown, amber. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 16:9 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 10. 場景：雲海（16:9，1344×768）

第三區：枝葉間的大空間、擺動的樹枝平台、雲海和月光。

參考圖：「主視覺」當風格參考。

Prompt:

```
Environment concept, background art only, no characters: the cloud sea in the upper canopy of the world-tree at blue hour, side view layered paper diorama. Swaying branch platforms and hanging vines in the play layer, layers of paper-cut leaves, a vast sea of clouds below painted in ink wash with soft bleeding edges, distant canopies of other trees as pale silhouettes, a pale moon, wind visible as dry-brush streaks. Palette: cyan blue, moon white, ink. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, characters, people, text, sunlight glare
```

Midjourney:

```
Environment concept, background art only, no characters: the cloud sea in the upper canopy of the world-tree at blue hour, side view layered paper diorama. Swaying branch platforms and hanging vines in the play layer, layers of paper-cut leaves, a vast sea of clouds below painted in ink wash with soft bleeding edges, distant canopies of other trees as pale silhouettes, a pale moon, wind visible as dry-brush streaks. Palette: cyan blue, moon white, ink. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 16:9 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 11. 水墨打擊特效表（1:1，1024×1024）

打擊手感的視覺部分：潑墨命中、暈染、飛白刀光、朱印重擊、擊殺爆散、羽刃拖尾。

參考圖：「主視覺」當風格參考。

Prompt:

```
Game visual effects sheet in Chinese ink style on a plain light rice-paper background, isolated effects in a grid: (1) a hit spark as a black ink splatter burst with flying droplets, (2) an ink bleed stain spreading into the paper in three stages, (3) a sword slash arc as a dry-brush stroke with a white core, an azurite edge and broken flying-white gaps, (4) a heavy hit marked with a vermilion seal stamp, (5) an enemy death burst of ink, torn paper scraps and grey feathers, (6) a feather blade flying with a short azurite ribbon trail, (7) five feather blades returning to an open hand along curved ink lines, (8) a vermilion enemy warning glyph. High contrast, clean edges suitable for game sprites. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, characters, scenery, glow bloom, lens flare, text
```

Midjourney:

```
Game visual effects sheet in Chinese ink style on a plain light rice-paper background, isolated effects in a grid: (1) a hit spark as a black ink splatter burst with flying droplets, (2) an ink bleed stain spreading into the paper in three stages, (3) a sword slash arc as a dry-brush stroke with a white core, an azurite edge and broken flying-white gaps, (4) a heavy hit marked with a vermilion seal stamp, (5) an enemy death burst of ink, torn paper scraps and grey feathers, (6) a feather blade flying with a short azurite ribbon trail, (7) five feather blades returning to an open hand along curved ink lines, (8) a vermilion enemy warning glyph. High contrast, clean edges suitable for game sprites. No text. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 1:1 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```

## 12. 介面：樹幹剖面路線圖與三選一（16:9，1344×768）

選路畫面和獎勵三選一卡片的樣子。生圖模型寫字不準，字之後在 Godot 裡放。

參考圖：「主視覺」當風格參考。

Prompt:

```
Game UI mockup: a route map drawn as a cross-section of a gigantic tree in layered paper-cut and ink wash; rooms as small paper tags connected by root and branch paths; three acts from the roots at the bottom, through the trunk, to the cloud canopy at the top; a dove marker at the current room; two branching side areas, a honeycomb wax cave and a thunder-cloud eagle nest. On the right side, three tall reward cards in cut paper with large ink-painted icons (a feather, a wind gust, a vermilion seal) and one line of placeholder text each. Elegant, uncluttered, consistent with the in-game art. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer.
```

Negative:

```
photorealistic, photo, 3D render, CGI, plastic, glossy, anime cel shading, chibi, cute mascot, kawaii, neon colors, purple gradient, oversaturated, blurry, lowres, jpeg artifacts, watermark, signature, logo, text, letters, extra limbs, extra fingers, deformed beak, human face, mammal ears, cluttered background, sci-fi UI, glossy buttons, neon, clutter
```

Midjourney:

```
Game UI mockup: a route map drawn as a cross-section of a gigantic tree in layered paper-cut and ink wash; rooms as small paper tags connected by root and branch paths; three acts from the roots at the bottom, through the trunk, to the cloud canopy at the top; a dove marker at the current room; two branching side areas, a honeycomb wax cave and a thunder-cloud eagle nest. On the right side, three tall reward cards in cut paper with large ink-painted icons (a feather, a wind gust, a vermilion seal) and one line of placeholder text each. Elegant, uncluttered, consistent with the in-game art. Art style: layered paper-cut diorama combined with Chinese ink-wash painting (shuimo). Every shape is a cut sheet of thick handmade paper with visible paper thickness, slightly torn fibrous edges and a thin bright cut edge catching the light; soft cast shadows between paper layers; ink-wash gradients and ink bleed (wet ink spreading into rice paper) inside the shapes; occasional ink splatter and dry-brush strokes; mist between depth layers. Dusk lighting from the upper left with a warm amber rim light. Limited palette: ink black, warm rice-paper beige, dusk amber, azurite blue mineral pigment for the hero, vermilion seal red only for danger. Clear value separation: pale low-contrast background, mid-tone midground, highest contrast in the foreground action layer. --ar 16:9 --style raw --s 200 --no text, watermark, photorealistic, 3d render, anime, chibi, neon
```
