<?php
/**
 * Server-side rendering for Todo List (Plain JavaScript) block.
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

$wrapper_attributes = get_block_wrapper_attributes();
?>
<div <?php echo esc_attr( $wrapper_attributes ); ?>>
	<div class="todo-plain-js" data-todo-instance="plain-js-todo">
		<div class="todo-header">
			<h3><?php esc_html_e( 'Todo List (Plain JavaScript)', 'interactivity-api-demo' ); ?></h3>
			<p class="todo-count">
				<span data-todo-active-count>0</span>
				<span data-todo-active-count-text><?php esc_html_e( 'items left', 'interactivity-api-demo' ); ?></span>
			</p>
		</div>

		<div class="todo-input-container">
			<input
				type="text"
				class="todo-input"
				placeholder="<?php esc_attr_e( 'Add a new todo...', 'interactivity-api-demo' ); ?>"
				data-todo-input
			/>
			<button class="todo-add-button" data-todo-add-button>
				<?php esc_html_e( 'Add', 'interactivity-api-demo' ); ?>
			</button>
		</div>

		<div class="todo-filters">
			<button class="todo-filter-button" data-todo-filter="all">
				<?php esc_html_e( 'All', 'interactivity-api-demo' ); ?>
			</button>
			<button class="todo-filter-button" data-todo-filter="active">
				<?php esc_html_e( 'Active', 'interactivity-api-demo' ); ?>
			</button>
			<button class="todo-filter-button" data-todo-filter="completed">
				<?php esc_html_e( 'Completed', 'interactivity-api-demo' ); ?>
			</button>
		</div>

		<ul class="todo-list" data-todo-list>
			<!-- Todos will be rendered here by JavaScript -->
		</ul>

		<div class="todo-empty" data-todo-empty>
			<p><?php esc_html_e( 'No todos yet. Add one above!', 'interactivity-api-demo' ); ?></p>
		</div>
	</div>
</div>

