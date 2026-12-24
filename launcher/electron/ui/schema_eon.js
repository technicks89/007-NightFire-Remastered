// Everything or Nothing's settings as the launcher shows them. Its picture is the shared runtime's, kept in the same
// files as NightFire's (settings.toml and graphics.toml), so those pages are schema.js's without the keys only
// NightFire's code reads; the Game and Controls pages are its own (that game's src/common/game_info.cpp). Defaults and
// ranges are the code's.
{
    const NIGHTFIRE_ONLY = ['modern_menus', 'menu_colors', 'join_ip', 'hit_feedback'];
    const shared = SCHEMA.filter(p => ['display', 'graphics', 'style', 'effects'].includes(p.id)).map(p => ({
        ...p, groups: p.groups.map(g => ({ ...g, items: g.items.filter(i => !NIGHTFIRE_ONLY.includes(i.key)) })),
    }));
    const wheel = SCHEMA.find(p => p.id === 'controls').groups.find(g => g.items.some(i => i.key === 'wheel_range'));
    window.SCHEMA_EON = [
        ...shared,
        {
            id: 'game', title: 'Game', icon: 'target', groups: [
                {
                    title: 'Game', items: [
                        { f: 's', key: 'skip_intro', label: 'Skip intro movies', def: false, restart: true, help: 'The THX, MGM and EA logos.' },
                        { f: 's', key: 'hide_hud', label: 'Hide the HUD', def: false },
                        { f: 's', key: 'fov_percent', label: 'Field of view', def: 100, type: 'range', min: 50, max: 150, step: 5, unit: '%', help: 'On foot. Cutscenes widen too.' },
                        { f: 's', key: 'modern_buttons', label: 'Modern button pictures', def: true },
                        { f: 's', key: 'small_lock_dot', label: 'Small round lock-on dot', def: true, help: "Off: the game's square." },
                    ],
                },
                {
                    title: 'Driving missions', items: [
                        { f: 's', key: 'driving_60fps', label: 'Driving at 60 frames a second', def: true, help: 'From the next driving mission.' },
                        { f: 's', key: 'high_fps', label: 'Above 60 (experimental)', def: false, help: 'With a frame rate cap over 60. Up to a step behind; may flicker.' },
                    ],
                },
            ],
        },
        {
            id: 'controls', title: 'Controls', icon: 'pad', groups: [
                {
                    title: 'Mouse and keyboard', items: [
                        { f: 's', key: 'keyboard', label: 'Keyboard plays as controller 1', def: true },
                        { f: 's', key: 'mouse_look', label: 'Mouse look', def: true },
                        { f: 's', key: 'mouse_sensitivity', label: 'Mouse sensitivity', def: 100, type: 'range', min: 10, max: 400, step: 5, unit: '%' },
                        { f: 's', key: 'mouse_invert_y', label: 'Invert mouse Y', def: false },
                        { f: 's', key: 'camera_follow', label: 'Camera follows movement', def: false, help: 'The camera swings behind Bond as he moves, as with the controller.' },
                    ],
                },
                {
                    title: 'Aiming with the mouse', items: [
                        { f: 's', key: 'free_aim', label: 'Free aim', def: true, help: 'On foot, shots go to a crosshair in the middle of the view; the right mouse button aims.' },
                        { f: 's', key: 'aim_raise', label: 'Aim height', def: 6, type: 'range', min: 0, max: 15, step: 1, unit: '°', help: "How far free aim raises the view; 0 is the game's." },
                        { f: 's', key: 'free_aim_sensitivity', label: 'Sensitivity while aiming', def: 100, type: 'range', min: 10, max: 400, step: 5, unit: '%' },
                        { f: 's', key: 'aim_sensitivity', label: 'Lock-on dot and scope sensitivity', def: 100, type: 'range', min: 10, max: 400, step: 5, unit: '%' },
                    ],
                },
                wheel,
            ],
        },
    ];
}
