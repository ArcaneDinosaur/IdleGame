<script lang="ts">
    import type { TreeDefinition }
        from '../domain/activities/woodcutting/TreeDefinition';

    type Props = {
        treeDefinitions: TreeDefinition[];
    };

    let {
        treeDefinitions
    }: Props = $props();
</script>

<h1>Activities</h1>
<h2>Woodcutting</h2>
    {#each treeDefinitions as treeDefinition}
        <h3>{treeDefinition.name}</h3>
        <button>Start Cutting</button>
    {/each}