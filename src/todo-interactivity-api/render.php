<?php
/**
 * Server-side rendering for Todo List (Interactivity API) block.
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Block default content.
 * @param WP_Block $block      Block instance.
 * @return string Returns the block markup.
 *
 * @package InteractivityAPI\Demo
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

$context            = wp_interactivity_data_wp_context(
	array(
		'todos'   => array(),
		'filter'  => 'all',
		'newTodo' => '',
	)
);
$wrapper_attributes = get_block_wrapper_attributes();
?>

<div
	class="todo-interactivity-api"
	data-wp-interactive="todo-interactivity-api"
	<?php echo esc_attr( $context ); ?>
>
	<div class="todo-header">
		<h3><?php esc_html_e( 'Todo List (Interactivity API)', 'interactivity-api-demo' ); ?></h3>
		<p class="todo-count">
			<span data-wp-text="state.activeCount"></span>
			<span data-wp-text="state.activeCountText"></span>
		</p>
	</div>

	<div class="todo-input-container">
		<input
			type="text"
			class="todo-input"
			placeholder="<?php esc_attr_e( 'Add a new todo...', 'interactivity-api-demo' ); ?>"
			data-wp-on--input="actions.handleInputChange"
			data-wp-bind--value="context.newTodo"
		/>
		<button
			type="button"
			class="todo-add-button"
			data-wp-on--click="actions.addTodo"
			data-wp-bind--disabled="state.isInputEmpty"
		>
			<?php esc_html_e( 'Add', 'interactivity-api-demo' ); ?>
		</button>
	</div>

	<div class="todo-filters">
		<button
			class="todo-filter-button"
			value="all"
			data-wp-on--click="actions.setAllFilter"
			data-wp-class--active="state.isFilterAllEnabled"
		>
			<?php esc_html_e( 'All', 'interactivity-api-demo' ); ?>
		</button>
		<button
			class="todo-filter-button"
			value="active"
			data-wp-on--click="actions.setActiveFilter"
			data-wp-class--active="state.isFilterActiveEnabled"
		>
			<?php esc_html_e( 'Active', 'interactivity-api-demo' ); ?>
		</button>
		<button
			class="todo-filter-button"
			value="completed"
			data-wp-on--click="actions.setCompletedFilter"
			data-wp-class--active="state.isFilterCompletedEnabled"
		>
			<?php esc_html_e( 'Completed', 'interactivity-api-demo' ); ?>
		</button>
	</div>

	<ul class="todo-list">
		<template
			data-wp-each--todo="state.filteredTodos"
			data-wp-each-key="context.item.id"
		>
			<li
				class="todo-item"
				data-wp-class--completed="context.item.completed"
			>
				<input
					type="checkbox"
					class="todo-checkbox"
					data-wp-bind--hidden="state.isFilterCompletedEnabled"
					data-wp-on--change="actions.toggleTodo"
				/>
				<span class="todo-text" data-wp-text="context.todo.text"></span>
				<button
					class="todo-delete-button"
					data-wp-on--click="actions.deleteTodo"
					aria-label="<?php esc_attr_e( 'Delete todo', 'interactivity-api-demo' ); ?>"
				>
					×
				</button>
			</li>
		</template>
	</ul>

	<div class="todo-empty" data-wp-bind--hidden="state.hasTodos">
		<p><?php esc_html_e( 'No todos yet. Add one above!', 'interactivity-api-demo' ); ?></p>
	</div>
</div>
