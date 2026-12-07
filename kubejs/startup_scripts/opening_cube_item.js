// ===================================================================
// Активный осколок -> Осколок. При отпускании — россыпь частиц end_rod
// (через ванильную команду /particle), звук поломки, вайтлист.
// Работает ТОЛЬКО для игрока Mait53.
// ===================================================================
const OPENING_WHITELIST_BATCH = [
    'Player1',
    'Player2',
    'Player3',
]

const ALLOWED_PLAYER = 'Mait53'

StartupEvents.registry('item', event => {
    event.create('active_shard')
        .displayName('Активный осколок')
        .maxStackSize(1)
        .useAnimation('bow')
        .useDuration(itemstack => 40)
        .use((level, player, hand) => true)
        .releaseUsing((itemstack, level, entity, tick) => {
            if (!entity.player) return
            if (!level.server) return

            // Разрешаем использовать предмет только конкретному игроку
            if (entity.name.string !== ALLOWED_PLAYER) return

            itemstack.shrink(1)
            entity.give(Item.of('kubejs:shard'))
            entity.playSound('minecraft:entity.item.break', 1.0, 1.0)
            const pos = entity.position()
            const x = pos.x()
            const y = pos.y() + 1
            const z = pos.z()
            // Ванильная команда: гарантированно рисует 150 частиц
            // разом, независимо от особенностей KubeJS-обёртки
            level.server.runCommandSilent(
                `particle minecraft:end_rod ${x} ${y} ${z} 2 2 2 0.3 150 force`
            )
            openServerForNewbies(level, entity)
        })
    event.create('shard').displayName('Осколок')
})

function openServerForNewbies(level, player) {
    const server = level.server
    OPENING_WHITELIST_BATCH.forEach(name => {
        server.runCommandSilent(`whitelist add ${name}`)
    })
    server.tell(`§b${player.name.string} §fпожелал никогда не оставаться один`)
}