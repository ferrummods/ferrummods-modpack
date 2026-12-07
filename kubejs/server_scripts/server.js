ServerEvents.recipes(event => {
    event.shaped(
        Item.of('minecraft:light', 8),
        [
            'KGK',
            'BAB',
            'CGC'
        ],
        {
            A: 'minecraft:potion[potion_contents={potion:"minecraft:invisibility"}]',
            B: 'minecraft:verdant_froglight',
            C: 'minecraft:pearlescent_froglight',
            G: 'minecraft:glowstone',
            K: 'minecraft:ochre_froglight'
        }
    )
})

// Слушаем нативное событие NeoForge через глобальный класс NativeEvents
/*
NativeEvents.onEvent('net.neoforged.neoforge.event.level.BlockEvent$FluidPlaceBlockEvent', event => {
    let blockState = event.getNewState();
    let block = blockState.getBlock();

    let BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
    let blockId = BuiltInRegistries.BLOCK.getKey(block).toString();

    if (blockId === 'minecraft:cobblestone') {

        let ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

        let scorchiaBlock = BuiltInRegistries.BLOCK.get(
            ResourceLocation.parse('create:scorchia')
        );

        let scorchiaState = scorchiaBlock.defaultBlockState();

        event.setNewState(scorchiaState);
    }
});
*/